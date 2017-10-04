package Test::HGNC::REST::Accessor::Solr::SearchGene;

use Test::Class::Moose;
use Test::LWP::UserAgent;
use HGNC::REST::Accessor::Solr::SearchGene;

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
      num_found => 4,
      page => 1,
      previous_page => 0,
      max_score => 10.303161,
      total_pages => 4,
      start_row => 1,
      rows_in_page => 1,
      url => '/tools/search/#!/genes',
      solr_url => 'http://solr:8983/solr/symbols-dev/quick_search?q=braf or "braf"&wt=json&hl=true&hl.simple.pre=<span+class="highlight">&hl.simple.post=</span>&facet=true&facet.field=locus_type&facet.field=locus_group&facet.mincount=1&start=0&rows=1',
      method_list => [
        'page',
        'documents',
        'filters',
        'rows_in_page',
        'rows',
        'solr_url',
        'num_found',
        'previous_page',
        'url',
        'method_list',
        'facets',
        'query',
        'total_pages',
        'max_score',
        'start',
        'start_row'
      ],
      solr_result => {
        'highlighting' => {
          'f70ce751-b459-4db5-a601-91dc31503c68' => {
            'symbol' => [
              '<span class="highlight">BRAF</span>'
            ],
            'name' => [
              '<span class="highlight">B-Raf</span> proto-oncogene, serine/threonine kinase'
            ]
          }
        },
        'responseHeader' => {
          'params' => {
            'wt' => 'json',
            'facet' => 'true',
            'rows' => '1',
            'facet.field' => [
              'locus_type',
              'locus_group'
            ],
            'hl.simple.pre' => '<span class="highlight">',
            'hl' => 'true',
            'q' => 'braf',
            'hl.simple.post' => '</span>',
            'facet.mincount' => '1',
            'start' => '0'
          },
          'status' => 0,
          'QTime' => 7
        },

        'response' => {
          'maxScore' => '10.303161',
          'numFound' => 4,
          'docs' => [
            {
              'gene_family' => [
                'Mitogen-activated protein kinase kinase kinases',
                'RAF family'
              ],
              'date_approved_reserved' => '1991-07-16T00:00:00Z',
              'vega_id' => 'OTTHUMG00000157457',
              'locus_group' => 'protein-coding gene',
              'status' => 'Approved',
              'alias_symbol' => [
                'BRAF1'
              ],
              '_version_' => '1565623095542153223',
              'uuid' => 'f70ce751-b459-4db5-a601-91dc31503c68',
              'prev_name' => [
                'v-raf murine sarcoma viral oncogene homolog B'
              ],
              'lsdb' => [
                'LRG_299|http://www.lrg-sequence.org/LRG/LRG_299'
              ],
              'refseq_accession' => [
                'NM_004333'
              ],
              'locus_type' => 'gene with protein product',
              'iuphar' => 'objectId:1943',
              'gene_family_id' => [
                654,
                1157
              ],
              'cosmic' => 'BRAF',
              'hgnc_id' => 'HGNC:1097',
              'rgd_id' => [
                'RGD:619908'
              ],
              'ensembl_gene_id' => 'ENSG00000157764',
              'entrez_id' => '673',
              'omim_id' => [
                '164757'
              ],
              'symbol' => 'BRAF',
              'date_name_changed' => '2014-06-26T00:00:00Z',
              'location' => '7q34',
              'name' => 'B-Raf proto-oncogene, serine/threonine kinase',
              'date_modified' => '2017-03-24T00:00:00Z',
              'mgd_id' => [
                'MGI:88190'
              ],
              'score' => '10.303161',
              'ucsc_id' => 'uc003vwc.5',
              'uniprot_ids' => [
                'P15056'
              ],
              'orphanet' => 119066,
              'ccds_id' => [
                'CCDS5863'
              ],
              'ena' => [
                'M95712'
              ],
              'pubmed_id' => [
                2284096,
                1565476
              ],
              'location_sortable' => '07q34'
            }
          ],
          'start' => 0
        },
        'facet_counts' => {
          'facet_ranges' => {},
          'facet_fields' => {
            'locus_type' => [
              'gene with protein product',
              2,
              'pseudogene',
              1,
              'rna, long non-coding',
              1
            ],
            'locus_group' => [
              'protein-coding gene',
              2,
              'non-coding rna',
              1,
              'pseudogene',
              1
            ],
            'locus_set' => [
              {
                'types' => undef,
                'count' => 2,
                'name' => 'Protein-coding gene'
              },
              {
                'types' => [
                  {
                    'count' => 1,
                    'name' => 'RNA, long non-coding'
                  }
                ],
                'count' => 1,
                'name' => 'Non-coding RNA'
              },
              {
                'types' => [
                  {
                    'count' => 1,
                    'name' => 'Pseudogene'
                  }
                ],
                'count' => 1,
                'name' => 'Pseudogene'
              }
            ]
          },
          'facet_dates' => {},
          'facet_queries' => {}
        }
      }
    };
  }

  sub _build_doc_class {
    return 'HGNC::Solr::Doc::QuickGeneSearch';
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
    "QTime":7,
    "params":{
      "facet":"true",
      "facet.mincount":"1",
      "start":"0",
      "q":"braf",
      "hl.simple.pre":"<span class=\"highlight\">",
      "hl.simple.post":"</span>",
      "facet.field":["locus_type",
        "locus_group"],
      "wt":"json",
      "hl":"true",
      "rows":"1"}},
  "response":{"numFound":4,"start":0,"maxScore":10.303161,"docs":[
      {
        "hgnc_id":"HGNC:1097",
        "symbol":"BRAF",
        "name":"B-Raf proto-oncogene, serine/threonine kinase",
        "status":"Approved",
        "locus_type":"gene with protein product",
        "prev_name":["v-raf murine sarcoma viral oncogene homolog B"],
        "alias_symbol":["BRAF1"],
        "location":"7q34",
        "date_approved_reserved":"1991-07-16T00:00:00Z",
        "date_modified":"2017-03-24T00:00:00Z",
        "date_name_changed":"2014-06-26T00:00:00Z",
        "ena":["M95712"],
        "entrez_id":"673",
        "mgd_id":["MGI:88190"],
        "iuphar":"objectId:1943",
        "cosmic":"BRAF",
        "orphanet":119066,
        "pubmed_id":[2284096,
          1565476],
        "refseq_accession":["NM_004333"],
        "gene_family":["Mitogen-activated protein kinase kinase kinases",
          "RAF family"],
        "vega_id":"OTTHUMG00000157457",
        "lsdb":["LRG_299|http://www.lrg-sequence.org/LRG/LRG_299"],
        "ensembl_gene_id":"ENSG00000157764",
        "ccds_id":["CCDS5863"],
        "locus_group":"protein-coding gene",
        "omim_id":["164757"],
        "uniprot_ids":["P15056"],
        "ucsc_id":"uc003vwc.5",
        "rgd_id":["RGD:619908"],
        "gene_family_id":[654,
          1157],
        "location_sortable":"07q34",
        "uuid":"f70ce751-b459-4db5-a601-91dc31503c68",
        "_version_":1565623095542153223,
        "score":10.303161}]
  },
  "facet_counts":{
    "facet_queries":{},
    "facet_fields":{
      "locus_type":[
        "gene with protein product",2,
        "pseudogene",1,
        "rna, long non-coding",1],
      "locus_group":[
        "protein-coding gene",2,
        "non-coding rna",1,
        "pseudogene",1]},
    "facet_dates":{},
    "facet_ranges":{}},
  "highlighting":{
    "f70ce751-b459-4db5-a601-91dc31503c68":{
      "symbol":["<span class=\"highlight\">BRAF</span>"],
      "name":["<span class=\"highlight\">B-Raf</span> proto-oncogene, serine/threonine kinase"]}}}

    ))
  );

  $test->mock_class( $test->class_name->new(
    query => 'BRAF',
    start => 0,
    rows => 1,
    filters => [],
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
  $test->mock_class->query('alias_name:WIBBLE alias_name:WOBBLE');
  is $test->mock_class->query, '(alias_name:wibble or alias_name_string:wibble) (alias_name:wobble or alias_name_string:wobble)', 'should return the expected query';
}

sub test_filters {
  my $test = shift;
  isa_ok $test->mock_class->filters, 'ARRAY', 'filters';
  cmp_deeply $test->mock_class->filters, [], 'should have the expected filters array';
}

1;