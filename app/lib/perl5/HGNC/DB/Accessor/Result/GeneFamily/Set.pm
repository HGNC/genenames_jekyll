package HGNC::DB::Accessor::Result::GeneFamily::Set;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use namespace::autoclean;

has familyID => (
  is => 'ro',
  isa => 'Int',
  required => 1
);

has rootSymbol => (
  is => 'ro',
  isa => 'Maybe[Str]'
);

has familyName => (
  is => 'ro',
  isa => 'Str',
  required => 1
);

has comments => (
  is => 'ro',
  isa => 'Maybe[Str]'
);

has pubmedIDs => (
  is => 'ro',
  isa => 'Maybe[Str]'
);

has aliases => (
  is => 'ro',
  isa => 'Maybe[Str]'
);

has description => (
  is => 'ro',
  isa => 'Maybe[HashRef]'
);

has typicalGene => (
  is => 'ro',
  isa => 'Maybe[Str]'
);

has typicalUniProt => (
  is => 'ro',
  isa => 'Maybe[Str]'
);

has typicalGeneID => (
  is => 'ro',
  isa => 'Maybe[Int]'
);

has genes => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has subFamilies => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has superFamilies => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has recursiveGeneCount => (
  is => 'ro',
  isa => 'Maybe[Int]'
);

has advisors => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]'
);

has resources => (
  is => 'ro',
  isa => 'Maybe[ArrayRef]'
);

sub TO_JSON {
  my %this = %{ shift() };
  return { %this };
}

around 'BUILDARGS' => sub {
  my $orig = shift;
  my $class = shift;
  if (@_ == 1 && ref $_[0] eq 'HASH' && defined $_[0]->{id} && defined $_[0]->{name}){
    my $genefam = {};
    my $row = $_[0];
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
    
    $genefam->{genes} = $row->{genes};
    $genefam->{subFamilies} = $row->{subFamilies};
    $genefam->{superFamilies} = $row->{superFamilies};
    $genefam->{recursiveGeneCount} = $row->{recursiveGeneCount};
    $genefam->{advisors} = $row->{advisors};
    $genefam->{resources} = $row->{resources};
    return $class->$orig($genefam);
  }
  else {
    return $class->$orig(@_);
  }
};

__PACKAGE__->meta->make_immutable;
1;