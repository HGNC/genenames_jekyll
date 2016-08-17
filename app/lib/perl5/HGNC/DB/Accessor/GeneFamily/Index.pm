package HGNC::DB::Accessor::GeneFamily::Index;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use Sort::Naturally;
use namespace::autoclean;

has all_genefam => (
  isa => 'Maybe[ArrayRef]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_all_genefam'
);

with 'HGNC::DB::Accessor';

sub _build_sql{
  return q{
    SELECT f.id AS family_id,
             f.name AS family,
             f.abbreviation AS root_symbol
        FROM family_new f
    ORDER BY family
  };
}

sub _build_all_genefam {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute;
  my @for_json;
  
  while (my $row = $sth->fetchrow_hashref){
    my $genefam = {};
    $genefam->{familyName} = fix_latin($row->{family});
    $genefam->{familyID} = $row->{family_id};
    $genefam->{rootSymbol} = $row->{root_symbol};
    push @for_json, $genefam;
  }
  $sth->finish;
  
  @for_json = sort { ncmp($a->{familyName}, $b->{familyName})} @for_json;

  if(scalar @for_json){
    return \@for_json;
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;