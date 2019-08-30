package VGNC::REST::Accessor::Solr;

use Modern::Perl '2010'; #strict warnings and 5.10 features are switched on
use Moose::Role;
use LWP::UserAgent;
use JSON qw( decode_json encode_json );
use namespace::autoclean;
use HGNC::REST::Accessor::Solr;

with 'VGNC::Servable';

has images => (
  isa => 'Maybe[HashRef]',
  is  => 'rw',
	builder => '_image_set'
);

sub _image_set {
	my $self = @_;
	return {
		4932 =>  '/img/species-4932-thumbnail.png',
	  6239 =>  '/img/species-6239-thumbnail.png',
	  7227 =>  '/img/species-7227-thumbnail.png',
	  7955 =>  '/img/species-7955-thumbnail.png',
		8364 =>  '/img/species-8364-thumbnail.png',
	  9031 =>  '/img/species-9031-thumbnail.png',
	  9258 =>  '/img/species-9258-thumbnail.png',
	  9541 =>  '/img/species-9541-thumbnail.png',
	  9544 =>  '/img/species-9544-thumbnail.png',
		9597 =>  '/img/species-9597-thumbnail.png',
	  9598 =>  '/img/species-9598-thumbnail.png',
	  9606 =>  '/img/species-9606-thumbnail.png',
	  9615 =>  '/img/species-9615-thumbnail.png',
	  9796 =>  '/img/species-9796-thumbnail.png',
	  9823 =>  '/img/species-9823-thumbnail.png',
	  9913 =>  '/img/species-9913-thumbnail.png',
	  10090 => '/img/species-10090-thumbnail.png',
	  10116 => '/img/species-10116-thumbnail.png',
	  13616 => '/img/species-13616-thumbnail.png',
	  28377 => '/img/species-28377-thumbnail.png',
	  37293 =>  '/img/species-37293-thumbnail.png',
		61621 =>  '/img/species-61621-thumbnail.png',
		61622 =>  '/img/species-61622-thumbnail.png',
		1737458 =>  '/img/species-1737458-thumbnail.png'
	};
}

no Moose::Role; 

1;