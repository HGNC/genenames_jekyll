package HGNC::Report::Gene::ExternalResources::HomologResources;

use Modern::Perl '2010';
use Moose;
use HGNC::DB::Connection;
use HGNC::Report::Gene::ExternalResource::HomologResource;
use namespace::autoclean;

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
      order by rms_sym ASC
    );
    my $homsth = $db_con->dbh->prepare($homologs_query);
    my (@mgds, @rgds);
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
    push @species, \@mgds;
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
    push @species, \@rgds;
    $self->{species} = \@species;
  }
}

__PACKAGE__->meta->make_immutable;
1;