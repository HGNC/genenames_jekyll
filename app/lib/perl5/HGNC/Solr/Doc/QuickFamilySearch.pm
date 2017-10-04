package HGNC::Solr::Doc::QuickFamilySearch;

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
  default => 'family'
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
  $args{title} = $doc->{family_name};
  $args{url} = sprintf '/data/genefamily/#!/set/%s', $doc->{family_id};
  $args{display} = [
    {
      label => 'Page type',
      value => 'Family'
    },
    {
      label => 'HGNC family ID',
      value => $doc->{family_id}
    }
  ];

  push @{$args{display}}, { label => 'Root symbol', value => $doc->{root_symbol}} if $doc->{root_symbol};

  if (keys %{$hl->{$uuid}}){
    my %highlights;
    foreach my $key (keys %{$hl->{$uuid}}){
      given($key){
        when ('document_type'){
          $highlights{'Page type'} = $hl->{$uuid}->{$key};
        }
        when ('root_symbol'){
          $highlights{'Root symbol'} = $hl->{$uuid}->{$key};
        }
        when ('family_alias'){
          $highlights{'Family alias'} = $hl->{$uuid}->{$key};
        }
        when ('family_id'){
          $highlights{'Family ID'} = $hl->{$uuid}->{$key};
        }
        when ('family_name'){
          $highlights{'Family name'} = $hl->{$uuid}->{$key};
        }
        when ('gene_alias_name'){
          $highlights{'Gene name alias'} = $hl->{$uuid}->{$key};
        }
        when ('gene_alias_symbol'){
          $highlights{'Gene symbol alias'} = $hl->{$uuid}->{$key};
        }
        when ('gene_name'){
          $highlights{'Gene name'} = $hl->{$uuid}->{$key};
        }
        when ('gene_prev_name'){
          $highlights{'Previous gene name'} = $hl->{$uuid}->{$key};
        }
        when ('gene_prev_symbol'){
          $highlights{'Previous gene symbol'} = $hl->{$uuid}->{$key};
        }
        when ('gene_symbol'){
          $highlights{'Gene symbol'} = $hl->{$uuid}->{$key};
        }
        when ('hgnc_id'){
          $highlights{'HGNC ID'} = $hl->{$uuid}->{$key};
        }
      }
    }
    push @{$args{display}}, {label => 'Matches', value => \%highlights};
    
  }
  return $class->$orig(%args);
};

__PACKAGE__->meta->make_immutable;

1;