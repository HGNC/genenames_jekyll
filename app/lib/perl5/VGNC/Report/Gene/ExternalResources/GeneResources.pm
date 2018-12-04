package VGNC::Report::Gene::ExternalResources::GeneResources;

use Modern::Perl '2010';
use Moose;
use VGNC::Report::Gene::ExternalResource;
use namespace::autoclean;

has db_result => (
  is  => 'ro',
  required => 1
);

has resources => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]',
);

sub TO_JSON {
  my %this = %{ shift() };
  delete $this{db_result};
  if(scalar keys %this){
    return { %this };  
  }
  return undef;
}

sub BUILD {
  my $self = shift;

  my @resources; 
	my $sp = $self->db_result->get_column('latin_spp');
	
	my $ens_xref = $self->db_result->xrefs->search_related('xref', {'external_db.db_name' => 'ensembl_gene'}, { prefetch => 'external_db' }); 
  if($ens_xref != 0){	
		my $value = $ens_xref->first->xref;
		my $curated = $ens_xref->first->search_related('gene_xrefs', {'genefam_id' => $self->db_result->get_column('genefam_id')})->first->curated == 1 ? 'HGNC' : 'Ensembl';
    push @resources, [VGNC::Report::Gene::ExternalResource->new(id => $value, url => "https://www.ensembl.org/$sp/Gene/Summary?g=$value", source => $curated, type => 'Ensembl', links => [
      {
        type => 'Ensembl region in detail',
        url  => sprintf('https://www.ensembl.org/%s/Location/View?db=core;g=%s', $sp, $value),
      },
      {
        type => 'Ensembl gene sequence',
        url  => sprintf('https://www.ensembl.org/%s/Gene/Sequence?g=%s', $sp, $value),
      }
    ])];
  }

	my $ncbi_xref = $self->db_result->xrefs->search_related('xref', {'external_db.db_name' => 'ncbi_gene'}, { prefetch => 'external_db' }); 
	if($ncbi_xref != 0){
		my $value = $ncbi_xref->first->xref;
		my $curated = $ncbi_xref->first->search_related('gene_xrefs', {'genefam_id' => $self->db_result->get_column('genefam_id')})->first->curated == 1 ? 'HGNC' : 'NCBI';
    push @resources, [HGNC::Report::Gene::ExternalResource->new(id => $value, url => "http://view.ncbi.nlm.nih.gov/gene/$value", source => $curated, type => 'NCBI Gene')];		
	}
 
 
	my $bgd_xref = $self->db_result->xrefs->search_related('xref', {'external_db.db_name' => 'bgd_gene'}, { prefetch => 'external_db' }); 
	if($bgd_xref != 0){
		my $value = $bgd_xref->first->xref;
		my $curated = $bgd_xref->first->search_related('gene_xrefs', {'genefam_id' => $self->db_result->get_column('genefam_id')})->first->curated == 1 ? 'HGNC' : 'BGD';
    push @resources, [HGNC::Report::Gene::ExternalResource->new(id => $value, url => "http://bovinegenome.org/genepages/btau40/genes/$value", source => $curated, type => 'BGD Gene')];		
	}
  $self->{resources} = \@resources if scalar @resources;
}

__PACKAGE__->meta->make_immutable;
1;