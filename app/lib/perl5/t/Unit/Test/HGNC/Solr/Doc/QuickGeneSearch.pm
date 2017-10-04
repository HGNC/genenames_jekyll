package Test::HGNC::Solr::Doc::QuickGeneSearch;

use Test::Class::Moose;
use HGNC::Solr::Doc::QuickGeneSearch;

use constant DOC => {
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
};
use constant HL => {
  'f70ce751-b459-4db5-a601-91dc31503c68' => {
    'symbol' => [
      '<span class="highlight">BRAF</span>'
    ],
    'name' => [
      '<span class="highlight">B-Raf</span> proto-oncogene, serine/threonine kinase'
    ]
  }
};

with qw(
  Test::Class::Moose::Role::AutoUse
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Solr::Doc::QuickGeneSearch' );
}

sub test_setup {
  my $test = shift;
  $test->mock_class( $test->class_name->new(DOC, HL));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new  display  url  title  type  gene_name  gene_symbol  TO_JSON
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
      'value' => 'Gene',
      'label' => 'Page type'
    },
    {
      'value' => 'HGNC:1097',
      'label' => 'HGNC ID'
    },
    {
      'value' => 'Gene with protein product',
      'label' => 'Locus type'
    },
    {
      'value' => {
        'Gene name' => [
          '<span class="highlight">B-Raf</span> proto-oncogene, serine/threonine kinase'
        ],
        'Gene symbol' => [
          '<span class="highlight">BRAF</span>'
        ]
      },
      'label' => 'Matches'
    }
  ];
  cmp_deeply $test->mock_class->display, $exp, 'should return the expected arrayref';
}

sub test_url {
  my $test = shift;
  is $test->mock_class->url, '/data/gene-symbol-report/#!/hgnc_id/HGNC:1097', 'should return the expected url';
}

sub test_title {
  my $test = shift;
  is $test->mock_class->title, undef, 'should return the expected title';
}

sub test_type {
  my $test = shift;
  is $test->mock_class->type, 'gene', 'should return the expected type';
}

sub test_gene_name {
  my $test = shift;
  is $test->mock_class->gene_name, 'B-Raf proto-oncogene, serine/threonine kinase', 'should return the expected gene_name';
}

sub test_gene_symbol {
  my $test = shift;
  is $test->mock_class->gene_symbol, 'BRAF', 'should return the expected gene_symbol';
}

sub test_TO_JSON {
  my $test = shift;
  cmp_deeply $test->mock_class->TO_JSON, {
    'url' => '/data/gene-symbol-report/#!/hgnc_id/HGNC:1097',
    'gene_symbol' => 'BRAF',
    'type' => 'gene',
    'gene_name' => 'B-Raf proto-oncogene, serine/threonine kinase',
    'display' => [
      {
        'value' => 'Gene',
        'label' => 'Page type'
      },
      {
        'value' => 'HGNC:1097',
        'label' => 'HGNC ID'
      },
      {
        'value' => 'Gene with protein product',
        'label' => 'Locus type'
      },
      {
        'value' => {
          'Gene name' => [
            '<span class="highlight">B-Raf</span> proto-oncogene, serine/threonine kinase'
          ],
          'Gene symbol' => [
            '<span class="highlight">BRAF</span>'
          ]
        },
        'label' => 'Matches'
      }
    ]
  }, 'should return the expected TO_JSON';
}

1;