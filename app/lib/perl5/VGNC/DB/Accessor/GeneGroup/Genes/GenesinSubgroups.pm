package VGNC::DB::Accessor::GeneGroup::Genes::GenesInSubgroups;

use Modern::Perl '2010';
use Moose;
use Sort::Naturally;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::GeneGroup::Genes::GenesInSubgroups';

with 'VGNC::DB::Accessor';


sub _build_genes {
  my $self = shift;
	my $schema = $self->db_connection->schema;
	my $group = $schema->resultset('GeneFamily')->search({
		'me.id' => $self->id
	}, {
		prefetch => [
			{'family_genes' => 'gene' },
			{'subfamilies' => { 'child_family' => {'family_genes' => 'gene'}}},
		]
	})->first;
	
  my @genes;
	foreach my $subfamily ($group->subfamilies){
		foreach my $child_fam ($subfamily->child_family){
			foreach my $fam_genes ( $child_fam->family_genes) {	
				my $gene_row = $fam_genes->gene;
    		my $gene = {
      		hgncID         => $gene_row->assigned_id,
      		approvedSymbol => $gene_row->assigned_symbol,
      		approvedName   => $gene_row->assigned_name,
      		chromosome     => '1',
      		locusType      => '1',
      		customSort     => '',
      		groupName     => $child_fam->name,
      		groupID       => $child_fam->id
    		};
    		push @genes, $gene;
			}
		}
  }


  my @sorted_genes;
  foreach my $gene (sort { ncmp($a->{groupName}, $b->{groupName}) || ncmp($a->{customSort}, $b->{customSort})} @genes) {
    push @sorted_genes, $gene;
  }

  if(scalar @sorted_genes){
    return \@sorted_genes;
  }
  return undef;
}


__PACKAGE__->meta->make_immutable;