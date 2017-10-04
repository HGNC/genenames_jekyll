package Test::HGNC::DB::Accessor::Result::GeneFamily::Set;

use Test::Class::Moose;

with 'Test::Class::Moose::Role::AutoUse';

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::Result::GeneFamily::Set' );
}

sub test_setup {
  my $test = shift;
  $test->mock_class( $test->class_name->new({
    id => 1,
    name => 'WIBBLE complexes',
    abbreviation => 'WBL',
    external_note => 'This is a load of wibble',
    pubmed_ids => '123, 456',
    aliases => 'wob, bib',
    desc_comment => 'This is only a test',
    desc_label => 'Testing',
    desc_source => 'wibble|http://www.wibble.org',
    desc_go => 'go now',
    typical_gene => 'WBL1',
    md_prot_id => 'AB845639',
    gd_hgnc_id => 1,
    genes => [qw(
      WBL1 WBL2
    )],
    subFamilies => [2, 3],
    superFamilies => [4, 5],
    recursiveGeneCount => 10,
    advisors => ['me'],
    resources => ['my site|http://here.com']
  }));
}

sub test_constructor {
  my $test = shift;
  can_ok $test->class_name, qw(
    new          familyID        rootSymbol          familyName
    comments     pubmedIDs       aliases             description
    typicalGene  typicalUniProt  typicalGeneID       genes
    subFamilies  superFamilies   recursiveGeneCount  advisors
    resources    TO_JSON
  );
  ok my $mock = $test->mock_class, 'We should have a mocked class';
  isa_ok $mock, $test->class_name, '... and the object it returns';
}

sub test_familyID {
  my $test = shift;
  throws_ok {$test->mock_class->familyID(2)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->familyID, 1, 'retrieved the familyID correctly';
}

sub test_familyName {
  my $test = shift;
  throws_ok {$test->mock_class->familyName('Wobble')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->familyName, 'WIBBLE complexes', 'retrieved the familyName correctly';
}

sub test_rootSymbol {
  my $test = shift;
  throws_ok {$test->mock_class->rootSymbol ('WOB1')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->rootSymbol , 'WBL', 'retrieved the rootSymbol  correctly';
}

sub test_comments {
  my $test = shift;
  throws_ok {$test->mock_class->comments ('HE HE')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->comments , 'This is a load of wibble', 'retrieved the comments  correctly';
}

sub test_pubmedIDs {
  my $test = shift;
  throws_ok {$test->mock_class->pubmedIDs ('126')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->pubmedIDs , '123, 456', 'retrieved the pubmedIDs  correctly';
}

sub test_aliases {
  my $test = shift;
  throws_ok {$test->mock_class->aliases ('126')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->aliases , 'wob, bib', 'retrieved the aliases correctly';
}

sub test_description {
  my $test = shift;
  throws_ok {$test->mock_class->description({})} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->description, {
    body  => 'This is only a test',
    label => 'Testing',
    source => 'wibble',
    sourceURL => 'http://www.wibble.org',
    go => 'go now'
  }, 'retrieved the description correctly';
}

sub test_typicalGene {
  my $test = shift;
  throws_ok {$test->mock_class->typicalGene('WOB1')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->typicalGene , 'WBL1', 'retrieved the typicalGene correctly';
}

sub test_typicalUniProt {
  my $test = shift;
  throws_ok {$test->mock_class->typicalUniProt('TEST')} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->typicalUniProt, 'AB845639', 'retrieved the typicalUniProt correctly';
}

sub test_typicalGeneID {
  my $test = shift;
  throws_ok {$test->mock_class->typicalGeneID(2)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->typicalGeneID, 1, 'retrieved the typicalGeneID correctly';
}

sub test_genes {
  my $test = shift;
  throws_ok {$test->mock_class->genes(['TEST'])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->genes, [qw(WBL1 WBL2)], 'retrieved the genes correctly';
}

sub test_subFamilies {
  my $test = shift;
  throws_ok {$test->mock_class->subFamilies(['TEST'])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->subFamilies, [2, 3], 'retrieved the subFamilies correctly';
}

sub test_superFamilies {
  my $test = shift;
  throws_ok {$test->mock_class->superFamilies(['TEST'])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->superFamilies, [4, 5], 'retrieved the superFamilies correctly';
}

sub test_recursiveGeneCount {
  my $test = shift;
  throws_ok {$test->mock_class->recursiveGeneCount(2)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->recursiveGeneCount, 10, 'retrieved the recursiveGeneCount correctly';
}

sub test_advisors {
  my $test = shift;
  throws_ok {$test->mock_class->advisors(['you'])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->advisors, ['me'], 'retrieved the advisors correctly';
}

sub test_resources {
   my $test = shift;
  throws_ok {$test->mock_class->resources(['TEST'])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $test->mock_class->resources, ['my site|http://here.com'], 'retrieved the resources correctly';
}

1;