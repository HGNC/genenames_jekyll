package HGNC::REST::Accessor::Solr::SearchFamily;

use Modern::Perl '2010';
use Moose;
use HGNC::Solr::Doc::QuickFamilySearch;
use namespace::autoclean;

has query => (
  isa => 'Maybe[Str]',
  is  => 'rw',
  required => 1,
  trigger => \&_query_trigger,
);

with 'HGNC::Servable', 'HGNC::REST::Accessor::Solr';


sub _query_trigger {
  my ($self, $query) = @_;
  return '' unless $query;
  foreach my $key (qw(family_name family_alias gene_alias_name gene_name gene_prev_name)){
    $query = _expand_text_query($query, $key);
  }
  
  if($query !~ m/[":]/){
    $query = _expand_keyword_query($query);
  }
  warn sprintf "MY QUERY:%s", $query;
  $self->{query} = $query;
}

sub _build_url {
  return '/tools/search/#!/family';
}

sub _build_method_list {
  my $meta = __PACKAGE__->meta;
  my @attrs;
  for my $att ( $meta->get_all_attributes ) {
    push @attrs, $att->name;
  }
  return \@attrs;
}

sub _build_solr_url {
  my $self = shift;
  my $search_url = sprintf(
    '%s:%d/solr/families%s/quick_search?q=%s&wt=json&hl=true&hl.simple.pre=<span+class="highlight">&hl.simple.post=</span>&start=%d&rows=%d&hl.fragsize=80&sort=score+desc,family_name_sort+asc',
    $self->server_config->{solr}->{host},
    $self->server_config->{solr}->{port},
    $self->server_config->{solr}->{db_suffix},
    $self->query,
    $self->start,
    $self->rows
  );
  warn $search_url;
  return $search_url;
}

sub BUILD {
  my $self = shift;
  my @docs;
  foreach my $doc (@{$self->solr_result->{response}->{docs}}){
    push @docs, HGNC::Solr::Doc::QuickFamilySearch->new($doc, $self->solr_result->{highlighting} );
  }
  $self->documents(\@docs);
}

__PACKAGE__->meta->make_immutable;