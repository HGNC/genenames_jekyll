package VGNC::DB::Accessor::Homologs::VgncHomologsByVgncId;

use Modern::Perl '2010';
use Moose;
use HGNC::DB::Accessor::Result::Homolog::Vgnc;
use namespace::autoclean;

has homologs => (
  is => 'ro',
  isa => 'Maybe[ArrayRef[HGNC::DB::Accessor::Result::Homolog::Vgnc]]',
);

has vgnc_id => (
  is => 'ro',
  isa => 'Str',
  required => 1,
);

with 'VGNC::DB::Accessor';

sub BUILD {
	my $self = shift;
	my $schema = $self->db_connection->schema;
	my @homologs;
	
	my $gene = $schema->resultset('Gene')->search({
  	assigned_id => $self->vgnc_id,
	},{ 
		prefetch => [ 'gene_ortholog']
	})->first;

	warn $gene->assigned_symbol;
	
	my $hgnc; $schema->storage->debug(1);
	if ( $gene->gene_ortholog ) {
		$hgnc = $schema->resultset('Hgnc')->search({ hgnc_symbol =>  $gene->gene_ortholog->db_id_a})->single;
	} elsif ($gene->xrefs > 0){ 
		my @hgnc_xrefs =  $gene->xrefs->search_related('xref', {'external_db.db_name' => 'hgnc_ortholog'}, {prefetch => 'external_db'});
		if (scalar @hgnc_xrefs > 0){ 
			$hgnc =  $schema->resultset('Hgnc')->search({ hgnc_symbol => $hgnc_xrefs[0]->xref })->single;
		}
	} else {
		$hgnc = $schema->resultset('Hgnc')->search({ hgnc_symbol => $gene->assigned_symbol})->single;
	}
	
	warn $hgnc;
	
	my @genes; 
	if ($hgnc ) { $schema->storage->debug(1);
	my $hgnc_id = $hgnc->hgnc_id;
		@genes = $schema->resultset('Gene')->search({
			assigned_id => { '!=' => $gene->assigned_id },
			-or => [			
				'gene_ortholog.db_id_a' => $hgnc_id,
				-and => [ 
					'xref.xref' => $hgnc_id,
					'external_db.db_name' => 'hgnc_ortholog'
					],
				'assigned_symbol' => $gene->assigned_symbol 
				]
		},{
			prefetch => [ 
				{'gene_species' => 'species'},
				{ 'xrefs' => { 'xref' => 'external_db'}},
				'gene_ortholog'
			]
		})->all;
	} else {
		@genes = $schema->resultset('Gene')->search({
			assigned_id => { '!=' => $gene->assigned_id },
			'assigned_symbol' => $gene->assigned_symbol 
		});
	}

  foreach my $gene (@genes){
		my $latin_species = $gene->gene_species->species->ensembl_species_name;
		$latin_species =~s/_/ /g;	
 	 	my $species = $gene->gene_species->species->display_name . " (" . ucfirst $latin_species . ")";
    push @homologs, HGNC::DB::Accessor::Result::Homolog::Vgnc->new(
      vgnc_id => $gene->assigned_id,
      hgnc_id => $self->vgnc_id,
      symbol  => $gene->assigned_symbol,
      species => $species
    );
  }
	
  $self->{homologs} = \@homologs if scalar @homologs;
}

__PACKAGE__->meta->make_immutable;