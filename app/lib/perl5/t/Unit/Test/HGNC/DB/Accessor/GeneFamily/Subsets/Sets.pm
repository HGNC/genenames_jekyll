package Test::HGNC::DB::Accessor::GeneFamily::Subsets::Sets;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::GeneFamily::Subsets::Sets;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::GeneFamily::Subsets::Sets' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    [qw(id  name  abbreviation)],
    [qw(1 WIBBLE WBL)]
  ];
  $test->mock_class( $test->class_name->new({
    id => 1,
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(id subsets);
};

sub test_id {
  my $test = shift;
  throws_ok {$test->mock_class->id(1)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->id, 1, 'retrieved the id correctly';
}

sub test_subsets {
  my $test = shift;
  my $subsets = $test->mock_class->subsets;
  isa_ok $subsets, 'ARRAY', 'the reference returned';
  throws_ok {$test->mock_class->subsets([])} qr/read-only\saccessor/, 'should not act as a setter';
  cmp_deeply $subsets, [{
    familyName => 'WIBBLE',
    familyID => 1,
    rootSymbol => 'WBL' 
  }], 'should create the correct ArrayRef';
}

1;