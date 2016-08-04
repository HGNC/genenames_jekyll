package HGNC::Report::Gene::ExternalResources::HomologResources;

use Modern::Perl '2010';
use Moose;
use HGNC::DB::Connection;
use HGNC::Report::Gene::ExternalResource::HomologResource;
use namespace::autoclean;
use Sort::Naturally;

has db_result => (
  is  => 'ro',
  isa => 'HashRef',
  required => 1
);

has species => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]'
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
  if(
    $self->db_result->{"curated_mgd_ids"} ||
    $self->db_result->{"derived_mgd_ids"} ||
    $self->db_result->{"derived_rgd_ids"}
  ){
    my $db_con = HGNC::DB::Connection->new(db => 'g4public');
    my $homologs_query = qq(
      SELECT rms_sym
      FROM rat_mus_symbol
      WHERE rms_id = ?
    );

    my $homsth = $db_con->dbh->prepare($homologs_query);
    my (@mgds, @rgds, @vgnc);
    if($self->db_result->{curated_mgd_ids}){
      my @cur_mgd_ids = split m/,\s?/, $self->db_result->{curated_mgd_ids};
      foreach my $mgd_id (@cur_mgd_ids){
        $homsth->execute($mgd_id);
        my @hom_data = @{$homsth->fetchall_arrayref({})};
        if(scalar @hom_data){
          push @mgds, {
            species => 'Mus musculus',
            id      => $mgd_id,
            url     => "http://www.informatics.jax.org/marker/$mgd_id",
            symbol  => $hom_data[0]->{rms_sym},
            type    => 'MGD',
            source  => 'HGNC'
          };
        }
      }
    }
    elsif($self->db_result->{derived_mgd_ids}){
      my @der_mgd_ids = split m/,\s?/, $self->db_result->{derived_mgd_ids};
      foreach my $mgd_id (@der_mgd_ids){
        $homsth->execute($mgd_id);
        my @hom_data = @{$homsth->fetchall_arrayref({})};
        if(scalar @hom_data){
          push @mgds, HGNC::Report::Gene::ExternalResource::HomologResource->new(
            species => 'Mus musculus',
            id     => $mgd_id,
            url    => "http://www.informatics.jax.org/marker/$mgd_id",
            symbol => $hom_data[0]->{rms_sym},
            type   => 'MGD', 
            source => 'MGD'
          );
        }
      }
    }
    if (scalar @mgds){
      my @s = sort { ncmp($a->{symbol}, $b->{symbol})} @mgds;
      push @species, \@s;
    }

    if($self->db_result->{derived_rgd_ids}){
      my @der_rgd_ids = split m/,\s?/, $self->db_result->{derived_rgd_ids};
      foreach my $rgd_id (@der_rgd_ids){
        $homsth->execute($rgd_id);
        my @hom_data = @{$homsth->fetchall_arrayref({})};
        if(scalar @hom_data){
          push @rgds, HGNC::Report::Gene::ExternalResource::HomologResource->new(
            species => 'Rattus norvegicus',
            id     => $rgd_id,
            url    => "http://rgd.mcw.edu/rgdweb/report/gene/main.html?id=$rgd_id",
            symbol => $hom_data[0]->{rms_sym},
            type   => 'RGD',
            source => 'RGD'
          );
        }
      }
    }
    if (scalar @rgds){
      my @s = sort { ncmp($a->{symbol}, $b->{symbol})} @rgds;
      push @species, \@s;
    }
    

    my $vgnc_con = HGNC::DB::Connection->new(db => 'vgnc_public');
    my $vgnc_query = qq(
      select g.assigned_id, g.assigned_symbol, REPLACE(s.ensembl_species_name, '_', ' ') as species
      from genefam_orthologs o, genefam g, species s
      where o.db_id_a = ?
      and o.genefam_id_b = g.genefam_id
      and g.taxon_id = s.taxon_id
    );
    my $vgncsth = $vgnc_con->dbh->prepare($vgnc_query);
    
    $vgncsth->execute(sprintf('HGNC:%d', $self->db_result->{hgnc_id}));
    my @vgnc_data = @{$vgncsth->fetchall_arrayref({})};
    
    my %species;
    foreach my $orth (@vgnc_data){
      my $species = ucfirst $orth->{species};
      $species{$species} = [] unless($species{$species});
      my $u = sprintf 'http://vertebrate.genenames.org/data/gene-symbol-report/#/vgnc_id/%s', $orth->{assigned_id};
      push @{$species{$species}}, HGNC::Report::Gene::ExternalResource::HomologResource->new(
        species => $species,
        id      => $orth->{assigned_id},
        url     => $u,
        symbol  => $orth->{assigned_symbol},
        type    => 'VGNC',
        source  => 'VGNC'
      );
    }
    foreach my $sp (keys %species){
      my @s = sort { ncmp($a->{symbol}, $b->{symbol})} @{$species{$sp}};
      push @species, \@s;
    }
    

    my @species = sort { ncmp($a->[0]->{species}, $b->[0]->{species})} @species;

    $self->{species} = \@species  if scalar @species;
  }
}

__PACKAGE__->meta->make_immutable;
1;