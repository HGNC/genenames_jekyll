package HGNC::Solr::Doc::QuickSiteSearch;

use Modern::Perl '2010'; #strict warnings and 5.10 features are switched on
use Moose;
use HGNC::Exception::IncompleteParameters;
use namespace::autoclean;

has display => (
  isa => 'Maybe[ArrayRef]',
  is  => 'rw'
);

has url => (
  isa => 'Maybe[Str]',
  is  => 'rw',
);

has title => (
  isa => 'Maybe[Str]',
  is  => 'rw',
);

has type => (
  isa => 'Str',
  is  => 'rw',
);

sub TO_JSON { return { %{ shift() } }; }

around BUILDARGS => sub {
  my $orig  = shift;
  my $class = shift;
  my ($doc, $hl) = @_;

  unless (exists $doc->{uuid}){
    my $msg = 'Parameters missing: $doc';
    HGNC::Exception::IncompleteParameters->throw({
      message => $msg,
    });
  }

  unless (defined $hl){
    my $msg = 'Parameters missing: $hl';
    HGNC::Exception::IncompleteParameters->throw({
      message => $msg,
    });
  }

  my %args;
  my $uuid = $doc->{uuid};
  $args{type} = $doc->{document_type};  
  $args{title} = $doc->{page_title};
  $args{url} = $doc->{page_url};
  $args{display} = [
    {
      label => 'Page type',
      value => 'Other'
    },
    {
      label => 'URL',
      value => $doc->{page_url}
    }
  ];

  if (keys %{$hl->{$uuid}}){
    my %highlights;
    foreach my $key (keys %{$hl->{$uuid}}){
      given($key){
        when ('document_type'){
          $highlights{'Page type'} = $hl->{$uuid}->{$key};
        }
        when ('page_url'){
          $highlights{'URL'} = $hl->{$uuid}->{$key};
        }
        when ('page_content'){
          my $conts = $hl->{$uuid}->{$key};
          for (my $i=0; $i< scalar @{ $conts }; $i++){
            my $cont = shift @{$conts};
            $cont .= ' ...</em>';
            $cont = '<em>... '.$cont;
            push @{$conts}, $cont;
          }
          $highlights{'Page content'} = $conts;
        }
        when ('page_title'){
          $highlights{'Page title'} = $hl->{$uuid}->{$key};
        }
      }
    }
    push @{$args{display}}, {label => 'Matches', value => \%highlights};
    
  }
  return $class->$orig(%args);
};

__PACKAGE__->meta->make_immutable;

1;