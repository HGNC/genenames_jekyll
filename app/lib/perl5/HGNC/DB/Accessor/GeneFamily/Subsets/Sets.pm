package HGNC::DB::Accessor::GeneFamily::Subsets::Sets;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use JSON qw( decode_json encode_json );
use Sort::Naturally;
use namespace::autoclean;

has id => (
  is => 'ro',
  isa => 'Int',
  required => 1,
);

has subsets => (
  isa => 'Maybe[ArrayRef]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_subsets'
);

with 'HGNC::DB::Accessor';

sub _build_sql {
  return q{
    select f.id,
           f.name,
           f.abbreviation
    FROM family_new f, hierarchy h
    where h.parent_fam_id = ?
    and h.child_fam_id = f.id
  };
}

sub _build_subsets {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute($self->id);
  my @subs;
  while (my $row = $sth->fetchrow_hashref){
    my $sub = {
      familyName => fix_latin($row->{name}),
      familyID   => $row->{id},
      rootSymbol => $row->{abbreviation}
    };
    push @subs, $sub;
  }
  $sth->finish;
  if(scalar @subs){
    my @subs = sort { ncmp($a->{familyName}, $b->{familyName})} @subs;
    return \@subs;
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;