package Test::Data::Genefamily::Service::Index;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;
use Test::Most;
use JSON qw( decode_json );

extends qw(
  Test::JSONService
);

override tests => sub {
  my $self = shift;
  super();

  unless($self->expected_empty || $self->expected_error){
    my $json = JSON->new;
    my $result = $json->decode($self->response->content);
    isa_ok $result, 'ARRAY',                 'The result';
    isa_ok $result->[0], 'HASH',             '... an element of which';
    ok exists $result->[0]{rootSymbol},      '    ... which has a rootSymbol field';
    ok $result->[0]{rootSymbol} =~ m/^\S+$/, '        ... that contains a string with no spaces';
    ok exists $result->[0]{familyID},        '    ... which has a familyID field';
    ok $result->[0]{familyID} =~ m/^\d+$/,   '        ... that contains ints';
    ok exists $result->[0]{familyName},      '    ... which has a familyName field';
    ok $result->[0]{familyName} =~ m/^.+$/,  '        ... that contains a string';
  }
};

Test::Data::Genefamily::Service::Index->new(
  url => 'http://localhost:3001/cgi-bin/genefamily/index',
)->run;

1;