package VGNC::Report::Gene::ExternalResources::HomologResources;

use Modern::Perl '2010';
use Moose;
use VGNC::Report::Gene::ExternalResource;
use VGNC::DB::Accessor::Homologs::VgncHomologsByVgncId;
use HGNC::Report::Gene::ExternalResource::HomologResource;
use namespace::autoclean;
use Sort::Naturally;

has db_result => (
  is  => 'ro',
  required => 1
);

has species => (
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
	my @species; 
 
  my $homologs = VGNC::DB::Accessor::Homologs::VgncHomologsByVgncId->new('vgnc_id' => $self->db_result->get_column('vgnc_id'));
  if($homologs->homologs){
    my %species;
    foreach my $orth (@{$homologs->homologs}){
      my $species = $orth->species;
      $species{$species} = [] unless($species{$species});
      my $u = sprintf '/data/gene-symbol-report/#!/vgnc_id/%s', $orth->vgnc_id;
      push @{$species{$species}}, HGNC::Report::Gene::ExternalResource::HomologResource->new(
        species => $species,
        id      => $orth->vgnc_id,
        url     => $u,
        symbol  => $orth->symbol,
        type    => 'VGNC',
        source  => 'VGNC'
      );
    }
    foreach my $sp (keys %species){
      my @s = sort { ncmp($a->{symbol}, $b->{symbol})} @{$species{$sp}};
      push @species, \@s;
    }
  }			
						
  @species = sort { ncmp($a->[0]->{species}, $b->[0]->{species})} @species;
 
  $self->{species} = \@species if scalar @species;
}

__PACKAGE__->meta->make_immutable;
1;