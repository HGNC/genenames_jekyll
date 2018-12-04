package VGNC::DB::Accessor::GeneGroup::Group;

use Modern::Perl '2010';
use Moose;
use Encoding::FixLatin qw(fix_latin);
use VGNC::DB::Accessor::GeneGroup::Genes::GenesInGroup;
use VGNC::DB::Accessor::GeneGroup::Subgroups::Groups;
use VGNC::DB::Accessor::GeneGroup::Supergroups::Groups;

extends 'HGNC::DB::Accessor::GeneGroup::Group';

has group => (
  isa => 'Maybe[HGNC::DB::Accessor::Result::GeneGroup::Group]',
  is  => 'ro',
  lazy => 1,
  init_arg => undef,
  builder => '_build_group'
);

with 'VGNC::DB::Accessor';

sub _build_group {
  my $self = shift;
  my $genegroup;
	my $row = { groupID => $self->id };
	
	
	my $schema = $self->db_connection->schema;
	my $group = $schema->resultset('GeneFamily')->search({
		'me.id' => $self->id
	}, {
		prefetch => [
			{'family_genes' => {
					'gene' => [
						'gene_status',
						{'gene_locus_type' => 'locus_type'},
						{'prev_symbols' => 'alt_symbol'},
						{'alias_symbols' => 'alt_symbol'},
						{'locations' => {'location' => 'chr'}},
						{'gene_species' => 'species'}
					]
				} 
			},
			{'subfamilies' => 'child_family'},
			{'superfamilies' => 'parent_family'}
		]
	})->first;
	
	if ($group) {	
		$row->{groupName} = $group->name;
		
    $row->{genes} = VGNC::DB::Accessor::GeneGroup::Genes::GenesInGroup->new(
      id            => $self->id,
			group					=> $group
    )->genes;

		$row->{subGroups} = VGNC::DB::Accessor::GeneGroup::Subgroups::Groups->new(
      id            => $self->id,
      group 				=> $group
    )->subgroups;
		
		$row->{superGroups} = VGNC::DB::Accessor::GeneGroup::Supergroups::Groups->new(
      id            => $self->id,
      group 				=> $group
    )->supergroups;
		
		$genegroup = HGNC::DB::Accessor::Result::GeneGroup::Group->new($row);
	}
	
	
	return $genegroup;
}

__PACKAGE__->meta->make_immutable;