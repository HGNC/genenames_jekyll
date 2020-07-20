package HGNC::Solr::Doc::QuickGeneSearch;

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
  default => 'gene'
);

has gene_name => (
  isa => 'Maybe[Str]',
  is  => 'rw',
);

has gene_symbol => (
  isa => 'Maybe[Str]',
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
  
  $args{gene_symbol} = $doc->{symbol};
  $args{gene_name} = $doc->{name};
  $args{url} = sprintf '/data/gene-symbol-report/#!/hgnc_id/%s', $doc->{hgnc_id};
  $args{display} = [
    {
      label => 'Page type',
      value => 'Gene'
    },
    {
      label => 'HGNC ID',
      value => $doc->{hgnc_id},
    },
    {
      label => 'Locus type',
      value => ucfirst($doc->{locus_type})
    },
    {
      label => 'Status',
      value => $doc->{status}
    }
  ];

  if (keys %{$hl->{$uuid}}){
    my %highlights;
    foreach my $key (keys %{$hl->{$uuid}}){
      given($key){
        when ('alias_name'){
          $highlights{'Gene name alias'} = $hl->{$uuid}->{$key};
        }
        when ('alias_symbol'){
          $highlights{'Gene symbol alias'} = $hl->{$uuid}->{$key};
        }
        when ('ccds_id'){
          $highlights{'CCDS ID'} = $hl->{$uuid}->{$key};
        }
        when ('ena'){
          $highlights{'ENA, GenBank, DDJB accession'} = $hl->{$uuid}->{$key};
        }
        when ('ensembl_gene_id'){
          $highlights{'Ensembl gene ID'} = $hl->{$uuid}->{$key};
        }
        when ('entrez_id'){
          $highlights{'NCBI gene ID'} = $hl->{$uuid}->{$key};
        }
        when ('gene_group_id'){
          $highlights{'HGNC group ID'} = $hl->{$uuid}->{$key};
        }
        when ('hgnc_id'){
          $highlights{'HGNC ID'} = $hl->{$uuid}->{$key};
        }
        when ('locus_group'){
          $highlights{'Locus group'} = $hl->{$uuid}->{$key};
        }
        when ('locus_type'){
          $highlights{'Locus type'} = $hl->{$uuid}->{$key};
        }
        when ('mgd_id'){
          $highlights{'MGD ID'} = $hl->{$uuid}->{$key};
        }
        when ('name'){
          $highlights{'Gene name'} = $hl->{$uuid}->{$key};
        }
        when ('omim_id'){
          $highlights{'OMIM ID'} = $hl->{$uuid}->{$key};
        }
        when ('prev_name'){
          $highlights{'Previous gene name'} = $hl->{$uuid}->{$key};
        }
        when ('prev_symbol'){
          $highlights{'Previous gene symbol'} = $hl->{$uuid}->{$key};
        }
        when ('refseq_accession'){
          $highlights{'RefSeq accession'} = $hl->{$uuid}->{$key};
        }
        when ('rgd_id'){
          $highlights{'RGD ID'} = $hl->{$uuid}->{$key};
        }
        when ('status'){
          $highlights{'Symbol status'} = $hl->{$uuid}->{$key};
        }
        when ('symbol'){
          $highlights{'Gene symbol'} = $hl->{$uuid}->{$key};
        }
        when ('ucsc_id'){
          $highlights{'UCSC ID'} = $hl->{$uuid}->{$key};
        }
        when ('uniprot_ids'){
          $highlights{'UniProt Accession'} = $hl->{$uuid}->{$key};
        }
        when ('vega_id'){
          $highlights{'VEGA gene ID'} = $hl->{$uuid}->{$key};
        }
        when ('curator_notes'){
          $highlights{'Curator notes'} = $hl->{$uuid}->{$key};
        }
      }
    }
    push @{$args{display}}, {label => 'Matches', value => \%highlights};
    
  }
  return $class->$orig(%args);
};

__PACKAGE__->meta->make_immutable;

1;