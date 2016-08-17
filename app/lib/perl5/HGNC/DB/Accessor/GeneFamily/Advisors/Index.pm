package HGNC::DB::Accessor::GeneFamily::Advisors::Index;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use namespace::autoclean;

has all_genefam_advisors => (
  isa => 'Maybe[ArrayRef]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_all_genefam_advisors'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    SELECT f.id AS family_id,
             f.name AS family,
             f.abbreviation AS root_symbol,
             s.name,
             s.address,
             s.url
        FROM family_new f,
             specialist s,
             family_has_specialist fhs
       WHERE f.id =  fhs.fam_id
         AND fhs.specialist_id = s.id
    ORDER BY family, name
  };
};

sub _build_all_genefam_advisors {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute;
  my @for_json;
  my $current_id = 0;
  my $prev_genefam;
  while (my $row = $sth->fetchrow_hashref){
    if($row->{family_id} eq $current_id){
      push @{$prev_genefam->{advisors}}, {
        name => $row->{name},
        address => $row->{address},
        url => $row->{url}
      };
    }
    else {
      if($prev_genefam){
        push @for_json, $prev_genefam;
      }
      
      $current_id = $row->{family_id};
      $prev_genefam = {};
      $prev_genefam->{familyID} = $row->{family_id};
      $prev_genefam->{familyName} = fix_latin($row->{family});
      $prev_genefam->{familyAbbrev} = $row->{root_symbol};
      my @advisors;
      push @advisors, {
        name => fix_latin($row->{name}),
        address => fix_latin($row->{address}),
        url => $row->{url}
      };
      $prev_genefam->{advisors} = \@advisors;
    }
  }
  push @for_json, $prev_genefam if $prev_genefam;
  $sth->finish;
  if(scalar @for_json){
    return \@for_json;
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;