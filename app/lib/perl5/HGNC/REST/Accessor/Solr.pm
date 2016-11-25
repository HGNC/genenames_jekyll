package HGNC::REST::Accessor::Solr;

use Modern::Perl '2010'; #strict warnings and 5.10 features are switched on
use Moose::Role;
use LWP::Simple qw(get head);
use JSON qw( decode_json encode_json );
use namespace::autoclean;

requires '_build_url', '_build_solr_url', '_build_method_list';

has documents => (
  isa => 'Maybe[ArrayRef]',
  is  => 'rw',
);

has query => (
  isa => 'Maybe[Str]',
  is  => 'rw',
  required => 1,
);

has start => (
  isa => 'Maybe[Int]',
  is  => 'rw',
  required => 1,
);

has rows => (
  isa => 'Maybe[Int]',
  is  => 'rw',
  required => 1,
);

has num_found => (
  isa => 'Maybe[Int]',
  is  => 'rw',
  lazy    => 1,
  builder => '_build_num_found'
);

has page => (
  isa => 'Int',
  is  => 'rw',
  lazy    => 1,
  builder => '_build_page'
);

has previous_page => (
  isa => 'Int',
  is  => 'rw',
  lazy    => 1,
  builder => '_build_previous_page'
);

has max_score => (
  isa => 'Maybe[Num]',
  is  => 'rw',
  lazy    => 1,
  builder => '_build_max_score'
);

has total_pages => (
  isa => 'Maybe[Int]',
  is  => 'rw',
  lazy    => 1,
  builder => '_build_total_pages'
);

has start_row => (
  isa => 'Int',
  is  => 'rw',
  lazy    => 1,
  builder => '_build_start_row'
);

has rows_in_page => (
  isa => 'Int',
  is  => 'rw',
  lazy    => 1,
  builder => '_build_rows_in_page'
);

has url => (
  isa     => 'Str',
  is      => 'rw',
  lazy    => 1,
  builder => '_build_url'
);

has solr_url => (
  isa     => 'Str',
  is      => 'rw',
  lazy    => 1,
  builder => '_build_solr_url'
);

has solr_result => (
  isa     => 'Maybe[HashRef]',
  is      => 'ro',
  lazy    => 1,
  init_arg => undef,
  builder => '_build_solr_result'
);

has method_list => (
  isa     => 'ArrayRef',
  is      => 'ro',
  lazy    => 1,
  init_arg => undef,
  builder => '_build_method_list'
);

with 'HGNC::Servable';

sub TO_JSON {
  my $self = shift;
  for my $att ( @{$self->method_list} ) {
    $self->$att;
  }
  my %this = %{ $self };
  delete $this{server_config};
  delete $this{solr_result};
  return { %this };
}

sub _expand_text_query {
  my ($query, $key) = @_;
  $query = lc $query;
  $query =~ s/%22/"/g;
  my @qs;
  my $qr = qr/${key}:\s*(".+?")/;
  if (my @vals = $query =~ m/$qr/g){
      warn "EXPANDING type 1";
      push @qs, @vals;
  }
  $qr = qr/${key}:\s*((?:[^"]).+?)(?:\s|\)|$)/;
  if (my @vals = $query =~ m/$qr/g){
      warn "EXPANDING type 2";
      push @qs, @vals;
  }

  foreach my $val (@qs){
    my $key_string = sprintf '%s_string', $key;
    $query =~ s/${key}:${val}/($key:$val or $key_string:$val)/g;
  }
  return $query;
}

sub _expand_keyword_query {
  my ($query) = @_;
  $query = lc $query;
  $query = sprintf '%s or "%s"', $query, $query;
  return $query;
}

sub _build_num_found {
  my $self = shift;
  return $self->solr_result->{response}->{numFound};
}

sub _build_page {
  my $self = shift;
  my $page = 1 + int($self->start / $self->rows);
  return $page;
}

sub _build_previous_page {
  my $self = shift;
  my $page = int($self->start / $self->rows);
  return $page;
}

sub _build_max_score {
  my $self = shift;
  return $self->solr_result->{response}->{maxScore};
}

sub _build_total_pages {
  my $self = shift;
  my $total = roundup($self->solr_result->{response}->{numFound} / $self->rows);
  return $total;
}

sub _build_start_row {
  my $self = shift;
  my $page = 1 + int($self->start / $self->rows);
  my $start = ($page * $self->rows) - $self->rows + 1;
  return $start;
}

sub _build_rows_in_page {
  my $self = shift;
  my $prev_page = int($self->start / $self->rows);
  my $rows = ($self->rows * $prev_page) + scalar(@{$self->solr_result->{response}->{docs}});
  return $rows;
}

sub _build_solr_result {
  my $self = shift;
  my $result = get $self->solr_url;
  die "Could not get " . $self->solr_url unless defined $result;
  $result =~ tr/[\x01-\x7f]//cd;  # delete any byte with hi-bit set
  my $json = JSON->new;
  my $solr = $json->decode( $result );
  return $solr;
}

sub roundup {
  my ($n) = @_;
  return(($n == int($n)) ? $n : int($n + 1))
}



no Moose::Role; 

1;