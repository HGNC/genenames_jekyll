package Test::HGNC::Solr::Doc::QuickSiteSearch;

use Test::Class::Moose;
use HGNC::Solr::Doc::QuickSiteSearch;

use constant DOC => {
  'page_content' => 'page content removed',
  'page_url' => 'http://beta.genenames.org/help/search/',
  'document_type' => 'site',
  'page_title' => 'Search help',
  'score' => '4.1867957',
  '_version_' => '1565623109718900738',
  'uuid' => '8a948475-0768-4377-87ad-761b1dfb59f9'
};
use constant HL => {
  '8a948475-0768-4377-87ad-761b1dfb59f9' => {
    'page_content' => [
      '<em>...  operator OR, so inputing <span class="highlight">BRAF</span> RNA into the search box actually equates to <span class="highlight">BRAF</span> OR RNA ...</em>'
    ]
  }
};

with qw(
  Test::Class::Moose::Role::AutoUse
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Solr::Doc::QuickSiteSearch' );
}

sub test_setup {
  my $test = shift;
  $test->mock_class( $test->class_name->new(DOC, HL));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new  display  url  title  type  TO_JSON
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
  throws_ok {$test->class_name->new({}, HL)} qr/Parameters.*missing:/, 'should throw an error if required parameter $doc not provided';
  throws_ok {$test->class_name->new(DOC)} qr/Parameters.*missing:/, 'should throw an error if required parameter $hl not provided';
}

sub test_display {
  my $test = shift;
  isa_ok $test->mock_class->display, 'ARRAY', 'display';
  my $exp = [
    {
      'value' => 'Other',
      'label' => 'Page type'
    },
    {
      'value' => 'http://beta.genenames.org/help/search/',
      'label' => 'URL'
    },
    {
      'value' => {
        'Page content' => [
          '<em>... <em>... <em>... <em>...  operator OR, so inputing <span class="highlight">BRAF</span> RNA into the search box actually equates to <span class="highlight">BRAF</span> OR RNA ...</em> ...</em> ...</em> ...</em>'
        ]
      },
      'label' => 'Matches'
    }
  ];
  cmp_deeply $test->mock_class->display, $exp, 'should return the expected arrayref';
}

sub test_url {
  my $test = shift;
  is $test->mock_class->url, 'http://beta.genenames.org/help/search/', 'should return the expected url';
}

sub test_title {
  my $test = shift;
  is $test->mock_class->title, 'Search help', 'should return the expected title';
}

sub test_type {
  my $test = shift;
  is $test->mock_class->type, 'site', 'should return the expected type';
}

sub test_TO_JSON {
  my $test = shift;
  cmp_deeply $test->mock_class->TO_JSON, {
    'url' => 'http://beta.genenames.org/help/search/',
          'title' => 'Search help',
          'type' => 'site',
          'display' => [
            {
              'value' => 'Other',
              'label' => 'Page type'
            },
            {
              'value' => 'http://beta.genenames.org/help/search/',
              'label' => 'URL'
            },
            {
              'value' => {
                'Page content' => [
                  '<em>... <em>...  operator OR, so inputing <span class="highlight">BRAF</span> RNA into the search box actually equates to <span class="highlight">BRAF</span> OR RNA ...</em> ...</em>'
                ]
              },
              'label' => 'Matches'
            }
          ]
  }, 'should return the expected TO_JSON';
}

1;