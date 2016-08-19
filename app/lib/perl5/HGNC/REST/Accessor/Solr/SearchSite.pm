package HGNC::REST::Accessor::Solr::SearchSite;

use Modern::Perl '2010';
use Moose;
use HGNC::Solr::Doc::QuickSiteSearch;
use namespace::autoclean;

with 'HGNC::REST::Accessor::Solr';

sub _build_method_list {
  my $meta = __PACKAGE__->meta;
  my @attrs;
  for my $att ( $meta->get_all_attributes ) {
    push @attrs, $att->name;
  }
  return \@attrs;
}

sub _build_url {
  return '/tools/search/#!/site';
}

sub _build_solr_url {
  my $self = shift;
  my $search_url = $self->server_config->{solrServerHost} . '/solr/site-beta/quick_search?q=%s&wt=json&hl=true&hl.simple.pre=<span+class="highlight">&hl.simple.post=</span>&start=%d&rows=%d&hl.fragsize=80&sort=score+desc,page_title_sort+asc';
  $search_url = sprintf $search_url, $self->query, $self->start, $self->rows;
  return $search_url;
}

sub BUILD {
  my $self = shift;
  my @docs;
  foreach my $doc (@{$self->solr_result->{response}->{docs}}){
    push @docs, HGNC::Solr::Doc::QuickSiteSearch->new($doc, $self->solr_result->{highlighting} );
  }
  $self->documents(\@docs);
}

__PACKAGE__->meta->make_immutable;