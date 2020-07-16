package HGNC::Solr::Doc::QuickAllSearch;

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
  $args{type} = $doc->{document_type};
  if ($doc->{document_type} eq 'gene'){
    $args{gene_symbol} = $doc->{gene_symbol}->[0];
    $args{gene_name} = $doc->{gene_name}->[0];
    $args{url} = sprintf '/data/gene-symbol-report/#!/hgnc_id/%s', $doc->{hgnc_id}->[0];
    $args{display} = [
      {
        label => 'Page type',
        value => 'Gene'
      },
      {
        label => 'HGNC ID',
        value => $doc->{hgnc_id}->[0],
      },
      {
        label => 'Locus type',
        value => ucfirst($doc->{locus_type})
      },
      {
        label => 'Status',
        value => $doc->{symbol_status}
      }
    ];
  }
  elsif($doc->{document_type} eq 'group'){
    $args{title} = $doc->{group_name}->[0];
    $args{url} = sprintf '/data/genegroup/#!/group/%d', $doc->{group_id}->[0];
    $args{display} = [
      {
        label => 'Page type',
        value => 'Group'
      },
      {
        label => 'HGNC Group ID',
        value => $doc->{group_id}->[0]
      }
    ];
  }
  else {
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
  }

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
        when ('group_alias'){
          $highlights{'Group alias'} = $hl->{$uuid}->{$key};
        }
        when ('group_id'){
          $highlights{'Group ID'} = $hl->{$uuid}->{$key};
        }
        when ('group_name'){
          $highlights{'Group name'} = $hl->{$uuid}->{$key};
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
        when ('ccds_id'){
          $highlights{'CCDS ID'} = $hl->{$uuid}->{$key};
        }
        when ('ena'){
          $highlights{'ENA, GenBank, DDJB accession'} = $hl->{$uuid}->{$key};
        }
        when ('ensembl_gene_id'){
          $highlights{'Ensembl gene ID'} = $hl->{$uuid}->{$key};
        }
        when ('vega_id'){
          $highlights{'VEGA gene ID'} = $hl->{$uuid}->{$key};
        }
        when ('entrez_id'){
          $highlights{'NCBI gene ID'} = $hl->{$uuid}->{$key};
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
        when ('omim_id'){
          $highlights{'OMIM ID'} = $hl->{$uuid}->{$key};
        }
        when ('refseq_accession'){
          $highlights{'RefSeq accession'} = $hl->{$uuid}->{$key};
        }
        when ('rgd_id'){
          $highlights{'RGD ID'} = $hl->{$uuid}->{$key};
        }
        when ('symbol_status'){
          $highlights{'Symbol status'} = $hl->{$uuid}->{$key};
        }
        when ('ucsc_id'){
          $highlights{'UCSC ID'} = $hl->{$uuid}->{$key};
        }
        when ('uniprot_id'){
          $highlights{'UniProt Accession'} = $hl->{$uuid}->{$key};
        }
        when ('page_url'){
          $highlights{'URL'} = $hl->{$uuid}->{$key};
        }
        when ('page_content'){
          my $conts = $hl->{$uuid}->{$key};
          for (my $i=0; $i<scalar @{$hl->{$uuid}->{$key}}; $i++){
            my $cont = shift @{$hl->{$uuid}->{$key}};
            #$cont =~ s/^\W+//;
            #$cont =~ s/\W+$//;
            $cont .= ' ...</em>';
            $cont = '<em>... '.$cont;
            push @{$hl->{$uuid}->{$key}}, $cont;
          }
          $highlights{'Page content'} = $hl->{$uuid}->{$key};
        }
        when ('page_title'){
          $highlights{'Page title'} = $hl->{$uuid}->{$key};
        }
        when ('gene_curator_notes'){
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