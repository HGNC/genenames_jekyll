package VGNC::REST::Accessor::Solr;

use Modern::Perl '2010'; #strict warnings and 5.10 features are switched on
use Moose::Role;
use LWP::UserAgent;
use JSON qw( decode_json encode_json );
use namespace::autoclean;
use HGNC::REST::Accessor::Solr;

requires '_image_set';

with 'VGNC::Servable';

has images => (
  isa => 'Maybe[HashRef]',
  is  => 'rw',
	builder => '_image_set'
);

no Moose::Role; 

1;