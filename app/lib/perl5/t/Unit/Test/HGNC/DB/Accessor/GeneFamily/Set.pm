package Test::HGNC::DB::Accessor::GeneFamily::Set;

use Test::Class::Moose;
use DBD::Mock qw(Pool);
use DBI;
use HGNC::DB::Accessor::GeneFamily::Set;

with qw(
  Test::Class::Moose::Role::AutoUse
  Test::HGNC::DB::Accessor
);

BEGIN {
  has 'mock_class' => ( is => 'rw', isa => 'HGNC::DB::Accessor::GeneFamily::Set' );
}

after 'test_setup' => sub {
  my $test = shift;
  $test->mock_db_con->{dbh}->{mock_add_resultset} = [
    [qw(
      id          abbreviation  name        external_note
      pubmed_ids  desc_comment  desc_label  desc_source
      desc_go     typical_gene  md_prot_id  gd_hgnc_id
      aliases
    )],
    [
      654, 'MAP3K', 'Wibble',
      undef, undef, 'Wibble',
      'Wibble', 'Wibble|https://wibble.org/', undef,
      'MAP3K1', 'Q13233', 6848, '"MEKK"'
    ]
  ];
  $test->mock_class( $test->class_name->new({
    id => 1,
    db_connection => $test->mock_db_con
  }));
};

after 'test_constructor' => sub {
  my $test = shift;
  can_ok $test->class_name, qw(id set);
};

sub test_id {
  my $test = shift;
  throws_ok {$test->mock_class->id(1)} qr/read-only\saccessor/, 'should not act as a setter';
  is $test->mock_class->id, 1, 'retrieved the id correctly';
}

sub test_set {
  my $test = shift;
  my $set = $test->mock_class->set;
  isa_ok $set, 'HGNC::DB::Accessor::Result::GeneFamily::Set', 'the object returned';
  throws_ok {$test->mock_class->set({})} qr/read-only\saccessor/, 'should not act as a setter';
}

1;