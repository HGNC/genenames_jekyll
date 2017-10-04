package Test::HGNC::REST::Accessor::Solr;

use Test::Class::Moose::Role;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::Servable
);

requires qw(_build_expected _build_doc_class);

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(
    roundup      documents     query              start                  rows
    num_found    page          previous_page      max_score              total_pages
    start_row    rows_in_page  url                solr_url               solr_result
    method_list  TO_JSON      _expand_text_query  _expand_keyword_query  _user_agent
  );
};

BEGIN {
  has 'mock_class' => ( is => 'rw', does => 'HGNC::REST::Accessor::Solr' );
  has 'expected' => ( is => 'rw', isa => 'HashRef', builder => '_build_expected');
  has 'doc_class' => ( is => 'rw', isa => 'Str', builder => '_build_doc_class');
}

sub test_roundup {
  my $test = shift;
  is HGNC::REST::Accessor::Solr::roundup(0.2), 1, 'should round up 0.2 to 1';
  is HGNC::REST::Accessor::Solr::roundup(1), 1, 'should keep 1 as 1';
}

sub test__user_agent {
  my $test = shift;
  isa_ok $test->mock_class->_user_agent, 'LWP::UserAgent', '_user_agent';
}

sub test_documents {
  my $test = shift;
  isa_ok $test->mock_class->documents, 'ARRAY', 'documents';
  foreach my $doc (@{$test->mock_class->documents}){
    isa_ok $doc, $test->doc_class, 'each document';
  }
}

sub test_query {
  my $test = shift;
  is $test->mock_class->query, $test->expected->{query}, 'should give the expected query value';
}

sub test_start {
  my $test = shift;
  is $test->mock_class->start, $test->expected->{start}, 'should give the expected start value';
}

sub test_rows {
  my $test = shift;
  is $test->mock_class->rows, $test->expected->{rows}, 'should give the expected rows value';
}

sub test_num_found {
  my $test = shift;
  is $test->mock_class->num_found, $test->expected->{num_found}, 'should give the expected num_found value';
}

sub test_page {
  my $test = shift;
  is $test->mock_class->page, $test->expected->{page}, 'should give the expected page value';
}

sub test_previous_page {
  my $test = shift;
  is $test->mock_class->previous_page, $test->expected->{previous_page}, 'should give the expected previous_page value';
}

sub test_max_score {
  my $test = shift;
  is $test->mock_class->max_score, $test->expected->{max_score}, 'should give the expected max_score value';
}

sub test_total_pages {
  my $test = shift;
  is $test->mock_class->total_pages, $test->expected->{total_pages}, 'should give the expected total_pages value';
}

sub test_start_row {
  my $test = shift;
  is $test->mock_class->start_row, $test->expected->{start_row}, 'should give the expected start_row value';
}

sub test_rows_in_page {
  my $test = shift;
  is $test->mock_class->rows_in_page, $test->expected->{rows_in_page}, 'should give the expected rows_in_page value';
}

sub test_url {
  my $test = shift;
  is $test->mock_class->url, $test->expected->{url}, 'should give the expected url value';
}

sub test_solr_url {
  my $test = shift;
  is $test->mock_class->solr_url, $test->expected->{solr_url}, 'should give the expected solr_url value';
}

sub test_solr_result {
  my $test = shift;
  cmp_deeply $test->mock_class->solr_result, $test->expected->{solr_result}, 'should give the expected solr_result value';
}

sub test_method_list {
  my $test = shift;
  my @got = sort { lc($a) cmp lc($b) } @{$test->mock_class->method_list};
  my @expect = sort { lc($a) cmp lc($b) } @{$test->expected->{method_list}};
  cmp_deeply \@got, \@expect, 'should give the expected method_list value';
}

sub test_TO_JSON {
  my $test = shift;
  my $json = $test->mock_class->TO_JSON;
  foreach my $meth (@{$test->mock_class->method_list}){
    ok exists $json->{$meth}, sprintf 'has %s key', $meth;
  }
}

sub test__expand_text_query {
  my $test = shift;
  my $q = HGNC::REST::Accessor::Solr::_expand_text_query('gene_name:%22WIBBLE%22', 'gene_name');
  is $q, '(gene_name:"wibble" or gene_name_string:"wibble")', 'should expand the Solr query type 1';

  $q = HGNC::REST::Accessor::Solr::_expand_text_query('gene_name:WOBBLE BOBBLE', 'gene_name');
  is $q, '(gene_name:wobble or gene_name_string:wobble) bobble', 'should expand the Solr query type 2';

  $q = HGNC::REST::Accessor::Solr::_expand_text_query('BIBBLE', 'gene_name');
  is $q, 'bibble', 'should not expand the Solr query';
}

sub test__expand_keyword_query {
  my $q = HGNC::REST::Accessor::Solr::_expand_keyword_query('WIBBLE');
  is $q, 'wibble or "wibble"', 'should expand the Solr query';
}

1;