package HGNC::Report::Error;

use Modern::Perl '2010';
use Moose;
use Data::Dumper;

use namespace::autoclean;

has error => (
  is  => 'ro',
  isa => 'Str',
  required => 1
);

has message => (
  is  => 'ro',
  isa => 'Str',
  required => 1
);

sub TO_JSON {
  my %this = %{ shift() };  
  return { %this };
}


__PACKAGE__->meta->make_immutable;
1;