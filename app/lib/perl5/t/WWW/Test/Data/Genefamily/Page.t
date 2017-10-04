package Test::Data::Genefamily::Page;

use lib qw(/var/www/genenames_jekyll/app/lib/perl5/t/WWW);

use Moose;

extends qw(
  Test::PageTemplate
);

override tests => sub {
  my $self = shift;
  super();
  $self->test_tag_with_attribute('div', 'ui-view');
};

my $test = Test::Data::Genefamily::Page->new(
  url => 'http://localhost:3001/data/genefamily',
  title => 'Gene family | HUGO Gene Nomenclature Committee',
  app => 'genefamily'
);
$test->run;

1;