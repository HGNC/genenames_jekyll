package HGNC::DB::Accessor::GeneFamily::Set;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use HGNC::DB::Accessor::Result::GeneFamily::Set;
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
  isa => 'Maybe[HGNC::DB::Accessor::Result::GeneFamily::Set]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_set'
);

with 'HGNC::DB::Accessor';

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
  my $genefam;
  if (my $row = $sth->fetchrow_hashref){

    $row->{genes} = HGNC::DB::Accessor::GeneFamily::Genes::GenesInSet->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->genes;
   
    $row->{subFamilies} = HGNC::DB::Accessor::GeneFamily::Subsets::Sets->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->subsets;
    
    $row->{superFamilies} = HGNC::DB::Accessor::GeneFamily::Supersets::Sets->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->supersets;
    
    $row->{recursiveGeneCount} = HGNC::DB::Accessor::GeneFamily::Genes::DistinctGenesInSetAndSubsetsCount->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->count;

    $row->{advisors} = HGNC::DB::Accessor::GeneFamily::Advisors::AdvisorsInSet->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->advisors;

    $row->{resources} = HGNC::DB::Accessor::GeneFamily::Resources::ResourcesInSet->new(
      id            => $self->id,
      db_connection => $self->db_connection
    )->resources;
    
    $genefam = HGNC::DB::Accessor::Result::GeneFamily::Set->new($row);
  }
  $sth->finish;
  return $genefam;
}

__PACKAGE__->meta->make_immutable;