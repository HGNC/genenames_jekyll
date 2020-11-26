package HGNC::REST::Accessor::Solr::SearchGene;

use Modern::Perl '2010';
use Moose;
use VGNC::Solr::Doc::QuickGeneSearch;
use Data::Dumper;

use namespace::autoclean;

has facets => (
  isa => 'Maybe[HashRef]',
  is => 'rw',
  trigger => \&_facet_set,
);

has filters => (
  isa => 'Maybe[ArrayRef]',
  is => 'ro',
  required => 1,
);

has query => (
  isa => 'Maybe[Str]',
  is  => 'rw',
  required => 1,
  trigger => \&_query_trigger,
);

with 'HGNC::REST::Accessor::Solr';

sub _query_trigger {
  my ($self, $query) = @_;
  return '' unless $query;
  foreach my $key (qw(alias_name name prev_name)){
    $query = _expand_text_query($query, $key);
  }
  if($query !~ m/[":]/){
    $query = _expand_keyword_query($query);
  }
  $self->{query} = $query;
}

sub _build_url {
  return '/tools/search/#!/genes';
}

sub _facet_set {
  my ( $self, $facets ) = @_;
  my %types =  @{$facets->{locus_type}};
  my %groups = @{$facets->{locus_group}};
  my %statuses = @{$facets->{status}};
  my %tags = @{$facets->{symbol_report_tag}};
  my (@new_statuses, @new_facets, @new_tags);

  my $status_facet_template = [
    {
      name => 'Approved',
      count => 0
    },
    {
      name => 'Entry Withdrawn',
      count => 0
    }
  ];
  foreach my $status (@{$status_facet_template}){
    if (exists $statuses{lc $status->{name}}){
      $status->{count} = $statuses{lc $status->{name}};
      push @new_statuses, $status;
    }
  }
  $facets->{status_set} = \@new_statuses;

  my $facet_template = [
    {
      name  => 'Protein-coding gene',
      count => 0,
      types => undef
    },
    {
      name  => 'Non-coding RNA',
      count => 0,
      types => [
        {
          name  => 'RNA, cluster',
          count => 0
        },
        {
          name => 'RNA, long non-coding',
          count => 0
        },
        {
          name => 'RNA, micro',
          count => 0
        },
        {
          name => 'RNA, misc',
          count => 0
        },
        {
          name  => 'RNA, ribosomal',
          count => 0
        },
        {
          name => 'RNA, small cytoplasmic',
          count => 0
        },
        {
          name  => 'RNA, small nuclear',
          count => 0
        },
        {
          name  => 'RNA, small nucleolar',
          count => 0
        },
        {
          name  => 'RNA, transfer',
          count => 0
        },
        {
          name  => 'RNA, vault',
          count => 0
        },
        {
          name  => 'RNA, Y',
          count => 0
        }
      ]
    },
    {
      name =>'Phenotype',
      count => 0,
      types => undef
    },
    {
      name => 'Pseudogene',
      count => 0,
      types => [
        {
          name  => 'Immunoglobulin pseudogene',
          count => 0
        },
        {
          name  => 'Pseudogene',
          count => 0
        },
        {
          name  => 'RNA, pseudogene',
          count => 0
        },
        {
          name  => 'T cell receptor pseudogene',
          count => 0
        }
      ]
    },
    {
      name  => 'Other',
      count => 0,
      types => [
        {
          name  => 'Complex locus constituent',
          count => 0
        },
        {
          name => 'Endogenous retrovirus',
          count => 0
        },
        {
          name => 'Fragile site',
          count => 0
        },
        {
          name => 'Immunoglobulin gene',
          count => 0
        },
        {
          name  => 'Protocadherin',
          count => 0
        },
        {
          name => 'Readthrough',
          count => 0
        },
        {
          name  => 'Region',
          count => 0
        },
        {
          name  => 'T cell receptor gene',
          count => 0
        },
        {
          name  => 'Transposable element',
          count => 0
        },
        {
          name  => 'Unknown',
          count => 0
        },
        {
          name  => 'Virus integration site',
          count => 0
        }
      ]
    },
    {
      name  => 'Withdrawn',
      count => 0,
      types => undef
    },
  ];
  foreach my $group (@{$facet_template}){
    if (exists $groups{lc $group->{name}}){
      $group->{count} = $groups{lc $group->{name}};
      my @new_types;
      foreach my $type (@{$group->{types}}){
        if($type && exists $types{lc $type->{name}}){
          my $new_type = {
            name  => $type->{name},
            count => $types{lc $type->{name}}
          };
          push @new_types, $new_type;
        }
      }
      if(scalar @new_types > 0){
        $group->{types} = \@new_types;  
      }
      else {
        $group->{types} = undef;
      }
      push @new_facets, $group;
    }
  }
  $facets->{locus_set} = \@new_facets;

  if($facets->{symbol_report_tag}){
    my %tags = @{$facets->{symbol_report_tag}};
    my $tag_template = [
      {
        name => 'Ambiguous',
        count => 0
      },
      {
        name => 'Placeholder symbol',
        count => 0
      },
      {
        name => 'Stable symbol',
        count => 0
      }
    ];
    my @new_tags;
    foreach my $tag (@{$tag_template}){
      if (exists $tags{$tag->{name}}){
        $tag->{count} = $tags{$tag->{name}};
        push @new_tags, $tag;
      }
    }
    $facets->{tag_set} = \@new_tags;
  }
  


  $self->{facets} = $facets;
}

sub _build_solr_url {
  my $self = shift;
  
  my $search_url = sprintf(
    '%s:%d/solr/symbols%s/quick_search?q=%s&defType=edismax&tie=0.2&wt=json&hl=true&hl.simple.pre=<span+class="highlight">&hl.simple.post=</span>&facet=true&facet.field=locus_type&facet.field=locus_group&facet.field=status&facet.field=symbol_report_tag&facet.method=enum&facet.mincount=1&start=%d&rows=%d',
    $self->server_config->{solr}->{host},
    $self->server_config->{solr}->{port},
    $self->server_config->{solr}->{db_suffix},
    $self->query,
    $self->start,
    $self->rows
  );
  
  if($self->filters){
    foreach my $filter (@{$self->filters}){
      $search_url .= sprintf "&fq=%s:%s", $filter->{key}, $filter->{value};
      $filter->{value} =~ s/%22//g;
    }
  }
  return $search_url;
}

sub BUILD {
  my $self = shift;
  my $facets = $self->solr_result->{facet_counts}->{facet_fields};
  if($self->filters){
    if (grep{ 'symbol_report_tag' eq $_->{key}} @{$self->filters}){
      my @tags = grep{ 'symbol_report_tag' eq $_->{key}} @{$self->filters};
      my @new_srt_facet;
      for(my $i = 0; $i < scalar(@{$facets->{symbol_report_tag}}); $i++){
	      next if $i % 2;
        if($facets->{symbol_report_tag}->[$i] eq $tags[0]{value}) {
          my $j = $i + 1;
          push @new_srt_facet, $facets->{symbol_report_tag}->[$i], $facets->{symbol_report_tag}->[$j];
        }
      }
      if(@new_srt_facet){
        $facets->{symbol_report_tag} = \@new_srt_facet;
      }
    }
  }
  $self->facets($facets);
  
  my @docs;
  foreach my $doc (@{$self->solr_result->{response}->{docs}}){
    push @docs, VGNC::Solr::Doc::QuickGeneSearch->new($doc, $self->solr_result->{highlighting} );
  }

  $self->documents(\@docs);
}

__PACKAGE__->meta->make_immutable;