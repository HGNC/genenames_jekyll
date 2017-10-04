package Test::HGNC::REST::Accessor::Solr::SearchAll;

use Test::Class::Moose;
use Test::LWP::UserAgent;
use HGNC::REST::Accessor::Solr::SearchAll;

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
      num_found => 12,
      page => 1,
      previous_page => 0,
      max_score => 3.5556169,
      total_pages => 12,
      start_row => 1,
      rows_in_page => 1,
      url => '/tools/search/#!/all',
      solr_url => 'http://solr:8983/solr/all-dev/quick_search?q=braf or "braf"&wt=json&hl=true&hl.simple.pre=<span+class="highlight">&hl.simple.post=</span>&facet=true&facet.field=document_type&facet.field=locus_group&facet.field=locus_type&facet.mincount=1&start=0&rows=1',
      solr_result => {
        highlighting => {
          '3eb80ebe-948c-4884-8889-29b5f0a70362' => {
            'gene_symbol' => [
              '<span class="highlight">BRAF</span>'
            ],
            'gene_name' => [
              '<span class="highlight">B-Raf</span> proto-oncogene, serine/threonine kinase'
            ]
          }
        },
        responseHeader => {
          'params' => {
            'wt' => 'json',
            'facet' => 'true',
            'rows' => '1',
            'facet.field' => [
              'document_type',
              'locus_group',
              'locus_type'
            ],
            'hl.simple.pre' => '<span class="highlight">',
            'hl' => 'true',
            'q' => 'BRAF',
            'hl.simple.post' => '</span>',
            'facet.mincount' => '1',
            'start' => '0'
          },
          'status' => 0,
          'QTime' => 9
        },
        response => {
          'maxScore' => '3.5556169',
          'numFound' => 12,
          'docs' => [
            {
              'vega_id' => [
                'OTTHUMG00000157457'
              ],
              'locus_group' => 'protein-coding gene',
              'gene_alias_symbol' => [
                'BRAF1'
              ],
              '_version_' => '1565532465045438464',
              'uuid' => '3eb80ebe-948c-4884-8889-29b5f0a70362',
              'refseq_accession' => [
                'NM_004333'
              ],
              'locus_type' => 'gene with protein product',
              'uniprot_id' => [
                'P15056'
              ],
              'symbol_status' => 'Approved',
              'hgnc_id' => [
                'HGNC:1097'
              ],
              'rgd_id' => [
                'RGD:619908'
              ],
              'gene_symbol' => [
                'BRAF'
              ],
              'ensembl_gene_id' => [
                'ENSG00000157764'
              ],
              'entrez_id' => [
                '673'
              ],
              'document_type' => 'gene',
              'omim_id' => [
                '164757'
              ],
              'mgd_id' => [
                'MGI:88190'
              ],
              'score' => '3.5556169',
              'ucsc_id' => [
                'uc003vwc.5'
              ],
              'ena' => [
                'M95712'
              ],
              'ccds_id' => [
                'CCDS5863'
              ],
              'gene_name' => [
                'B-Raf proto-oncogene, serine/threonine kinase'
              ],
              'gene_prev_name' => [
                'v-raf murine sarcoma viral oncogene homolog B'
              ]
            }
          ],
          'start' => 0
        },
        facet_counts => {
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
            'document_type' => [
              'family',
              6,
              'gene',
              4,
              'site',
              2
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
            ],
            'category_set' => [
              {
                'count' => 4,
                'name' => 'Gene'
              },
              {
                'count' => 6,
                'name' => 'Family'
              },
              {
                'count' => 2,
                'name' => 'Site'
              }
            ]
          },
          'facet_dates' => {},
          'facet_queries' => {}
        }
      },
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
        'facets',
        'query',
        'total_pages',
        'max_score',
        'start',
        'start_row'
      ]
    };
  }

  sub _build_doc_class {
    return 'HGNC::Solr::Doc::QuickAllSearch';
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
    "QTime":9,
    "params":{
      "facet":"true",
      "facet.mincount":"1",
      "start":"0",
      "q":"BRAF",
      "hl.simple.pre":"<span class=\"highlight\">",
      "hl.simple.post":"</span>",
      "facet.field":["document_type",
        "locus_group",
        "locus_type"],
      "wt":"json",
      "hl":"true",
      "rows":"1"}},
  "response":{"numFound":12,"start":0,"maxScore":3.5556169,"docs":[
      {
        "hgnc_id":["HGNC:1097"],
        "gene_symbol":["BRAF"],
        "gene_name":["B-Raf proto-oncogene, serine/threonine kinase"],
        "symbol_status":"Approved",
        "locus_type":"gene with protein product",
        "gene_prev_name":["v-raf murine sarcoma viral oncogene homolog B"],
        "gene_alias_symbol":["BRAF1"],
        "ena":["M95712"],
        "entrez_id":["673"],
        "mgd_id":["MGI:88190"],
        "refseq_accession":["NM_004333"],
        "vega_id":["OTTHUMG00000157457"],
        "ensembl_gene_id":["ENSG00000157764"],
        "ccds_id":["CCDS5863"],
        "locus_group":"protein-coding gene",
        "uniprot_id":["P15056"],
        "ucsc_id":["uc003vwc.5"],
        "rgd_id":["RGD:619908"],
        "omim_id":["164757"],
        "document_type":"gene",
        "uuid":"3eb80ebe-948c-4884-8889-29b5f0a70362",
        "_version_":1565532465045438464,
        "score":3.5556169}]
  },
  "facet_counts":{
    "facet_queries":{},
    "facet_fields":{
      "document_type":[
        "family",6,
        "gene",4,
        "site",2],
      "locus_group":[
        "protein-coding gene",2,
        "non-coding rna",1,
        "pseudogene",1],
      "locus_type":[
        "gene with protein product",2,
        "pseudogene",1,
        "rna, long non-coding",1]},
    "facet_dates":{},
    "facet_ranges":{}},
  "highlighting":{
    "3eb80ebe-948c-4884-8889-29b5f0a70362":{
      "gene_name":["<span class=\"highlight\">B-Raf</span> proto-oncogene, serine/threonine kinase"],
      "gene_symbol":["<span class=\"highlight\">BRAF</span>"]}}}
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
  can_ok $test->class_name, qw(new facets query);
};

sub test_query {
  my $test = shift;
  is $test->mock_class->query, 'braf or "braf"', 'should return the expected query';
  $test->mock_class->query('gene_name:WIBBLE gene_name:WOBBLE');
  is $test->mock_class->query, '(gene_name:wibble or gene_name_string:wibble) (gene_name:wobble or gene_name_string:wobble)', 'should return the expected query';
}

sub test_facets {
  my $test = shift;
  isa_ok $test->mock_class->facets, 'HASH', 'facets';
  cmp_deeply $test->mock_class->facets, $test->expected->{solr_result}{facet_counts}{facet_fields}, 'should return the expected facet hashref';
}

1;