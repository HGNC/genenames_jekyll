package VGNC::DB::Accessor::GeneGroup::Genes::GenesInGroup;

use Modern::Perl '2010';
use Moose;
use Sort::Naturally qw(ncmp);
use namespace::autoclean;

extends 'HGNC::DB::Accessor::GeneGroup::Genes::GenesInGroup';

has group => (
  is => 'ro',
  required => 1,
);

with 'VGNC::DB::Accessor';

sub _build_genes {
  my $self = shift;
	my @objs;
	
	foreach my $family_gene ($self->group->family_genes){
		my $gene = $family_gene->gene;
    my %obj = (
      vgncID         	=> $gene->assigned_id,
      approvedSymbol	=> $gene->assigned_symbol,
      approvedName   	=> $gene->assigned_name,
      status         	=> $gene->gene_status->display,
      locusType     	=> $gene->gene_locus_type->locus_type->type,
      groupName     	=> 	$self->group->name,
      groupID       	=> 	$self->id,
      customSort     	=> '',
			species 				=> $gene->gene_species->species->display_name,
			img 						=> '/img/species-' . $gene->taxon_id . '-thumbnail.png'
    );
		
    $obj{chromosome} = $gene->locations->first->location->chr->display_name    if $gene->locations;
	
		my @prevs;
		foreach my $prev ($gene->prev_symbols){
			my $prev_data = {
				symbol => $prev->alt_symbol->symbol
			};
      $prev_data->{highlight} = \1 if $prev->alt_symbol->symbol eq $obj{customSort};
			push @prevs, $prev_data;
		}	
		$obj{previousSymbols} = \@prevs if scalar @prevs;	
		
		my @syns;
		foreach my $alias ($gene->alias_symbols){
			my $syn_data = {
				symbol => $alias->alt_symbol->symbol
			};
			push @syns, $syn_data;
		}	
		$obj{synoyms} = \@syns if scalar @syns;	
	
	  push @objs, \%obj;
	}	
	
  if(scalar @objs){
    my @genes = sort { ncmp($a->{customSort}, $b->{customSort})} @objs;
    return \@genes;
  }
	return undef;
}

__PACKAGE__->meta->make_immutable;