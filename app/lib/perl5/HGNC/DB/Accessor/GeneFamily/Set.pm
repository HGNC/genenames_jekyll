package HGNC::DB::Accessor::GeneFamily::Set;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use JSON qw( decode_json encode_json );
use Sort::Naturally;
use HGNC::DB::Accessor::GeneFamily::Genes::GenesInSet;
use HGNC::DB::Accessor::GeneFamily::Subsets::Sets;
use HGNC::DB::Accessor::GeneFamily::Supersets::Sets;
use HGNC::DB::Accessor::GeneFamily::Genes::DistinctGenesInSetAndSubsetsCount;
use HGNC::DB::Accessor::GeneFamily::Advisors::AdvisorsInSet;
use HGNC::DB::Accessor::GeneFamily::Resources::ResourcesInSet;
use namespace::autoclean;

has id => (
  is => 'ro',
  isa => 'Int',
  required => 1,
);

has set => (
  isa => 'HashRef',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_set'
);

has genes_within_family => (
  isa => 'Maybe[ArrayRef]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_genes_within_family'
);

has subsets => (
  isa => 'Maybe[ArrayRef]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_subsets'
);

has supersets => (
  isa => 'Maybe[ArrayRef]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_supersets'
);

has recursive_gene_count => (
  isa => 'Maybe[Int]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_recursive_gene_count'
);

has specialist_advisors => (
  isa => 'Maybe[ArrayRef]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_specialist_advisors'
);

has external_resources => (
  isa => 'Maybe[ArrayRef]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_external_resources'
);

with 'HGNC::DB::Accessor';

sub _build_external_resources {
  my $self = shift;
  my $resources = HGNC::DB::Accessor::GeneFamily::Resources::ResourcesInSet->new(
    id            => $self->id,
    db_connection => $self->db_connection
  )->resources;
  return $resources;
}

sub _build_specialist_advisors {
  my $self = shift;
  my $advisors = HGNC::DB::Accessor::GeneFamily::Advisors::AdvisorsInSet->new(
    id            => $self->id,
    db_connection => $self->db_connection
  )->advisors;
  return $advisors;
}

sub _build_recursive_gene_count {
  my $self = shift;
  my $count = HGNC::DB::Accessor::GeneFamily::Genes::DistinctGenesInSetAndSubsetsCount->new(
    id            => $self->id,
    db_connection => $self->db_connection
  )->count;
  return $count;
}

sub _build_genes_within_family {
  my $self = shift;
  my $genes = HGNC::DB::Accessor::GeneFamily::Genes::GenesInSet->new(
    id            => $self->id,
    db_connection => $self->db_connection
  )->genes;

  foreach my $gene (@$genes){
    if($gene->{customSort} eq $gene->{approvedSymbol}){
      $gene->{highlight} = \1;
    }
    my @syns;
    foreach my $syn (@{$gene->{synonyms}}){
      my $syn_data = {
        symbol => $syn
      };
      $syn_data->{highlight} = \1 if $syn eq $gene->{customSort};
      push @syns, $syn_data;
    }
    $gene->{synonyms} = \@syns if scalar @syns;
    my @prevs;
    foreach my $prev (@{$gene->{previousSymbols}}){
      my $prev_data = {
        symbol => $prev
      };
      $prev_data->{highlight} = \1 if $prev eq $gene->{customSort};
      push @prevs, $prev_data;
    }
    $gene->{previousSymbols} = \@prevs if scalar @prevs;
  }

  if(scalar @$genes){
    my @genes = sort { ncmp($a->{customSort}, $b->{customSort})} @$genes;
    return \@genes;
  }
  return undef;
}

sub _build_subsets {
  my $self = shift;
  my $subsets = HGNC::DB::Accessor::GeneFamily::Subsets::Sets->new(
    id            => $self->id,
    db_connection => $self->db_connection
  )->subsets;
  return $subsets;
}

sub _build_supersets {
  my $self = shift;
  my $supersets = HGNC::DB::Accessor::GeneFamily::Supersets::Sets->new(
    id            => $self->id,
    db_connection => $self->db_connection
  )->supersets;
  return $supersets;
}

sub _build_sql {
  return q{
    SELECT  f.id,
            f.abbreviation,
            f.name,
            f.external_note,
            f.pubmed_ids,
            f.desc_comment,
            f.desc_label,
            f.desc_source,
            f.desc_go,
            f.typical_gene,
            h.md_prot_id,
            h.gd_hgnc_id,
            group_concat(CONCAT("""", fa.alias, """" ) separator ', ') as aliases
    FROM family_new f
    LEFT OUTER JOIN pub_hgnc h ON (f.typical_gene = h.gd_app_sym)
    LEFT OUTER JOIN family_alias fa ON (fa.family_id = f.id)
    WHERE f.id = ?
    GROUP BY f.id,
             f.abbreviation,
             f.name,
             f.external_note,
             f.pubmed_ids,
             f.desc_comment,
             f.desc_label,
             f.desc_source,
             f.desc_go,
             f.typical_gene,
             h.md_prot_id,
             h.gd_hgnc_id
  };
}

sub _build_set {
  my $self = shift;
  my $sth = $self->db_connection->dbh->prepare($self->sql);
  $sth->execute($self->id);
  my $genefam = {};
  if (my $row = $sth->fetchrow_hashref){
    $genefam->{familyID} = $row->{id};
    $genefam->{rootSymbol} = $row->{abbreviation} if $row->{abbreviation};
    $genefam->{familyName} = fix_latin($row->{name});
    $genefam->{comments} = $row->{external_note} if $row->{external_note};
    $genefam->{pubmedIDs} = $row->{pubmed_ids} if $row->{pubmed_ids};
    $genefam->{aliases} = $row->{aliases} if $row->{aliases};
    if($row->{desc_comment}){
      $genefam->{description} = {
        body => $row->{desc_comment}
      };
      $genefam->{description}->{label} = $row->{desc_label} if $row->{desc_label};
      if ($row->{desc_source}){
        my ($source, $url) = split /\|/, $row->{desc_source};
        $genefam->{description}->{source} = $source if $source;
        $genefam->{description}->{sourceURL} = $url if $url;
      }
      $genefam->{description}->{go} = $row->{desc_go} if $row->{desc_go};
    }
    $genefam->{typicalGene} = $row->{typical_gene} if $row->{typical_gene};
    if ($row->{md_prot_id}){
      my @accs = split m/,[ ]?/, $row->{md_prot_id};
      $genefam->{typicalUniProt} = $accs[0];
    }
    $genefam->{typicalGeneID} = $row->{gd_hgnc_id} if $row->{gd_hgnc_id};
    $genefam->{genes} = $self->genes_within_family if $self->genes_within_family;
    $genefam->{subFamilies} = $self->subsets if $self->subsets;
    $genefam->{superFamilies} = $self->supersets if $self->supersets;
    $genefam->{recursiveGeneCount} = $self->recursive_gene_count if $self->recursive_gene_count;
    $genefam->{advisors} = $self->specialist_advisors if $self->specialist_advisors;
    $genefam->{resources} = $self->external_resources if $self->external_resources;
  }
  $sth->finish;
  return $genefam;
}

__PACKAGE__->meta->make_immutable;