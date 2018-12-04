package VGNC::DB::Accessor::GeneGroup::Index;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use Sort::Naturally;
use namespace::autoclean;

extends 'HGNC::DB::Accessor::GeneGroup::Index';

with 'VGNC::DB::Accessor';

sub _build_all_genegroups {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute;
  my @for_json;
  
  while (my $row = $sth->fetchrow_hashref){
    my $genegroup = {};
    $genegroup->{groupName} = fix_latin($row->{ggroup});
    $genegroup->{groupID} = $row->{group_id};
    $genegroup->{rootSymbol} = $row->{root_symbol};
    push @for_json, $genegroup;
  }
  $sth->finish;
  
  @for_json = sort { ncmp($a->{groupName}, $b->{groupName})} @for_json;

  if(scalar @for_json){
    return \@for_json;
  }
  return undef;
}

__PACKAGE__->meta->make_immutable;