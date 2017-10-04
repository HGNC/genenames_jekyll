package Test::HGNC::REST::Accessor::Solr::SearchSite;

use Test::Class::Moose;
use Test::LWP::UserAgent;
use HGNC::REST::Accessor::Solr::SearchSite;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::REST::Accessor::Solr
);

BEGIN {
  sub _build_expected {
    return {
      query => 'braf or "braf"',
      start => 0,
      rows => 1,
      num_found => 2,
      page => 1,
      previous_page => 0,
      max_score => 4.1867957,
      total_pages => 2,
      start_row => 1,
      rows_in_page => 1,
      url => '/tools/search/#!/site',
      solr_url => 'http://solr:8983/solr/site-dev/quick_search?q=braf or "braf"&wt=json&hl=true&hl.simple.pre=<span+class="highlight">&hl.simple.post=</span>&start=0&rows=1&hl.fragsize=80&sort=score+desc,page_title_sort+asc',
      method_list => [
        'page',
        'documents',
        'rows_in_page',
        'rows',
        'solr_url',
        'num_found',
        'previous_page',
        'url',
        'method_list',
        'query',
        'total_pages',
        'max_score',
        'start_row',
        'start'
      ],
      solr_result => {
        'highlighting' => {
          '8a948475-0768-4377-87ad-761b1dfb59f9' => {
            'page_content' => [
              '<em>...  operator OR, so inputing <span class="highlight">BRAF</span> RNA into the search box actually equates to <span class="highlight">BRAF</span> OR RNA ...</em>'
            ]
          }
        },
        'responseHeader' => {
          'params' => {
            'hl' => 'true',
            'sort' => 'score desc,page_title_sort asc',
            'hl.fragsize' => '80',
            'wt' => 'json',
            'hl.simple.post' => '</span>',
            'q' => 'braf',
            'rows' => '1',
            'hl.simple.pre' => '<span class="highlight">',
            'start' => '0'
          },
          'status' => 0,
          'QTime' => 81
        },
        'response' => {
          'maxScore' => '4.1867957',
          'numFound' => 2,
          'docs' => [
            {
              'page_content' => 'page content removed',
              'page_url' => 'http://beta.genenames.org/help/search/',
              'document_type' => 'site',
              'page_title' => 'Search help',
              'score' => '4.1867957',
              '_version_' => '1565623109718900738',
              'uuid' => '8a948475-0768-4377-87ad-761b1dfb59f9'
            }
          ],
          'start' => 0
        }
      }
    };
  }

  sub _build_doc_class {
    return 'HGNC::Solr::Doc::QuickSiteSearch';
  }
}

sub test_setup {
  my $test = shift;

  my $useragent = Test::LWP::UserAgent->new;
  $useragent->map_response(
    qr{quick_search}, HTTP::Response->new('200', 'OK', ['Content-Type' => 'application/json'], q(


{
  "responseHeader":{
    "status":0,
    "QTime":81,
    "params":{
      "hl.fragsize":"80",
      "sort":"score desc,page_title_sort asc",
      "start":"0",
      "q":"braf",
      "hl.simple.pre":"<span class=\"highlight\">",
      "hl.simple.post":"</span>",
      "wt":"json",
      "hl":"true",
      "rows":"1"}},
  "response":{"numFound":2,"start":0,"maxScore":4.1867957,"docs":[
      {
        "document_type":"site",
        "page_title":"Search help",
        "page_url":"http://beta.genenames.org/help/search/",
        "page_content":"page content removed",
        "uuid":"8a948475-0768-4377-87ad-761b1dfb59f9",
        "_version_":1565623109718900738,
        "score":4.1867957}]
  },
  "highlighting":{
    "8a948475-0768-4377-87ad-761b1dfb59f9":{
      "page_content":[" operator OR, so inputing <span class=\"highlight\">BRAF</span> RNA into the search box actually equates to <span class=\"highlight\">BRAF</span> OR RNA"]}}}


    ))
  );
  $test->mock_class( $test->class_name->new(
    query => 'BRAF',
    start => 0,
    rows => 1,
    _user_agent => $useragent
  ));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(new query);
};

sub test_query {
  my $test = shift;
  is $test->mock_class->query, 'braf or "braf"', 'should return the expected query';
  $test->mock_class->query('page_title:WIBBLE page_title:WOBBLE');
  is $test->mock_class->query, '(page_title:wibble or page_title_string:wibble) (page_title:wobble or page_title_string:wobble)', 'should return the expected query';
}

1;