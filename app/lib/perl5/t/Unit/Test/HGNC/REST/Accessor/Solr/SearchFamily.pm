package Test::HGNC::REST::Accessor::Solr::SearchFamily;

use Test::Class::Moose;
use Test::LWP::UserAgent;
use HGNC::REST::Accessor::Solr::SearchFamily;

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
      num_found => 6,
      page => 1,
      previous_page => 0,
      max_score => 2.0801132,
      total_pages => 6,
      start_row => 1,
      rows_in_page => 1,
      url => '/tools/search/#!/family',
      solr_url => 'http://solr:8983/solr/families-dev/quick_search?q=braf or "braf"&wt=json&hl=true&hl.simple.pre=<span+class="highlight">&hl.simple.post=</span>&start=0&rows=1&hl.fragsize=80&sort=score+desc,family_name_sort+asc',
      method_list => [
        'page',
        'documents',
        'rows',
        'rows_in_page',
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
          '39cb229f-ac12-4afc-95c2-f06b9e5c45d4' => {
            'gene_symbol' => [
              '<span class="highlight">BRAF</span>'
            ],
            'gene_name' => [
              '<span class="highlight">B-Raf</span> proto-oncogene, serine/threonine kinase'
            ]
          }
        },
        'responseHeader' => {
          'params' => {
            'hl' => 'true',
            'sort' => 'score desc,family_name_sort asc',
            'hl.fragsize' => '80',
            'wt' => 'json',
            'hl.simple.post' => '</span>',
            'q' => 'BRAF',
            'rows' => '1',
            'hl.simple.pre' => '<span class="highlight">',
            'start' => '0'
          },
          'status' => 0,
          'QTime' => 167
        },
        'response' => {
          'maxScore' => '2.0801132',
          'numFound' => 6,
          'docs' => [
            {
              'gene_alias_symbol' => [
                'BRAF1',
                'Raf-1',
                'c-Raf',
                'CRAF',
                'RSU2',
                'FLJ25965'
              ],
              'score' => '2.0801132',
              '_version_' => '1565623108525621249',
              'uuid' => '39cb229f-ac12-4afc-95c2-f06b9e5c45d4',
              'family_name' => 'RAF family',
              'gene_alias_name' => [
                'C-Raf proto-oncogene, serine/threonine kinase'
              ],
              'gene_prev_symbol' => [
                'ARAF1',
                'KSR'
              ],
              'family_id' => 1157,
              'hgnc_id' => [
                'HGNC:646',
                'HGNC:1097',
                'HGNC:9829',
                'HGNC:6465',
                'HGNC:18610'
              ],
              'gene_symbol' => [
                'ARAF',
                'BRAF',
                'RAF1',
                'KSR1',
                'KSR2'
              ],
              'gene_name' => [
                'A-Raf proto-oncogene, serine/threonine kinase',
                'B-Raf proto-oncogene, serine/threonine kinase',
                'Raf-1 proto-oncogene, serine/threonine kinase',
                'kinase suppressor of ras 1',
                'kinase suppressor of ras 2'
              ],
              'gene_prev_name' => [
                'v-raf murine sarcoma 3611 viral oncogene homolog 1',
                'v-raf murine sarcoma viral oncogene homolog B',
                'v-raf-1 murine leukemia viral oncogene homolog 1',
                'kinase suppressor of ras'
              ]
            }
          ],
          'start' => 0
        }
      }
    };
  }

  sub _build_doc_class {
    return 'HGNC::Solr::Doc::QuickFamilySearch';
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
    "QTime":167,
    "params":{
      "hl.fragsize":"80",
      "sort":"score desc,family_name_sort asc",
      "start":"0",
      "q":"BRAF",
      "hl.simple.pre":"<span class=\"highlight\">",
      "hl.simple.post":"</span>",
      "wt":"json",
      "hl":"true",
      "rows":"1"}},
  "response":{"numFound":6,"start":0,"maxScore":2.0801132,"docs":[
      {
        "gene_name":["A-Raf proto-oncogene, serine/threonine kinase",
          "B-Raf proto-oncogene, serine/threonine kinase",
          "Raf-1 proto-oncogene, serine/threonine kinase",
          "kinase suppressor of ras 1",
          "kinase suppressor of ras 2"],
        "family_id":1157,
        "gene_prev_name":["v-raf murine sarcoma 3611 viral oncogene homolog 1",
          "v-raf murine sarcoma viral oncogene homolog B",
          "v-raf-1 murine leukemia viral oncogene homolog 1",
          "kinase suppressor of ras"],
        "family_name":"RAF family",
        "gene_prev_symbol":["ARAF1",
          "KSR"],
        "gene_alias_name":["C-Raf proto-oncogene, serine/threonine kinase"],
        "gene_symbol":["ARAF",
          "BRAF",
          "RAF1",
          "KSR1",
          "KSR2"],
        "gene_alias_symbol":["BRAF1",
          "Raf-1",
          "c-Raf",
          "CRAF",
          "RSU2",
          "FLJ25965"],
        "hgnc_id":["HGNC:646",
          "HGNC:1097",
          "HGNC:9829",
          "HGNC:6465",
          "HGNC:18610"],
        "uuid":"39cb229f-ac12-4afc-95c2-f06b9e5c45d4",
        "_version_":1565623108525621249,
        "score":2.0801132}]
  },
  "highlighting":{
    "39cb229f-ac12-4afc-95c2-f06b9e5c45d4":{
      "gene_symbol":["<span class=\"highlight\">BRAF</span>"],
      "gene_name":["<span class=\"highlight\">B-Raf</span> proto-oncogene, serine/threonine kinase"]}}}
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
  $test->mock_class->query('gene_name:WIBBLE gene_name:WOBBLE');
  is $test->mock_class->query, '(gene_name:wibble or gene_name_string:wibble) (gene_name:wobble or gene_name_string:wobble)', 'should return the expected query';
}

1;