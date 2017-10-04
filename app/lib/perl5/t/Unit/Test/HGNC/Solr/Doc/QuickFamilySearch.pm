package Test::HGNC::Solr::Doc::QuickFamilySearch;

use Test::Class::Moose;
use HGNC::Solr::Doc::QuickFamilySearch;

use constant DOC => {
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
};

use constant HL => {
  '39cb229f-ac12-4afc-95c2-f06b9e5c45d4' => {
    'gene_symbol' => [
      '<span class="highlight">BRAF</span>'
    ],
    'gene_name' => [
      '<span class="highlight">B-Raf</span> proto-oncogene, serine/threonine kinase'
    ]
  }
};

with qw(
  Test::Class::Moose::Role::AutoUse
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::Solr::Doc::QuickFamilySearch' );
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
      'value' => 'Family',
      'label' => 'Page type'
    },
    {
      'value' => 1157,
      'label' => 'HGNC family ID'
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
  is $test->mock_class->url, '/data/genefamily/#!/set/1157', 'should return the expected url';
}

sub test_title {
  my $test = shift;
  is $test->mock_class->title, 'RAF family', 'should return the expected title';
}

sub test_type {
  my $test = shift;
  is $test->mock_class->type, 'family', 'should return the expected type';
}

sub test_TO_JSON {
  my $test = shift;
  cmp_deeply $test->mock_class->TO_JSON, {
    'url' => '/data/genefamily/#!/set/1157',
    'title' => 'RAF family',
    'type' => 'family',
    'display' => [
      {
        'value' => 'Family',
        'label' => 'Page type'
      },
      {
        'value' => 1157,
        'label' => 'HGNC family ID'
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