package VGNC::REST::Accessor::Solr::SearchGene;

use Modern::Perl '2010';
use Moose;
use VGNC::Solr::Doc::QuickGeneSearch;
use namespace::autoclean;

extends 'HGNC::REST::Accessor::Solr::SearchGene';

has facets => (
  isa => 'Maybe[HashRef]',
  is => 'rw',
  trigger => \&_facet_set,
);

with 'VGNC::REST::Accessor::Solr';

sub _image_set {
	my $self = @_;
	return {
		4932 =>  '/img/species-4932-thumbnail.png',
	  6239 =>  '/img/species-6239-thumbnail.png',
	  7227 =>  '/img/species-7227-thumbnail.png',
	  7955 =>  '/img/species-7955-thumbnail.png',
		8364 =>  '/img/species-8364-thumbnail.png',
	  9031 =>  '/img/species-9031-thumbnail.png',
	  9258 =>  '/img/species-9258-thumbnail.png',
	  9541 =>  '/img/species-9541-thumbnail.png',
	  9544 =>  '/img/species-9544-thumbnail.png',
		9597 =>  '/img/species-9597-thumbnail.png',
	  9598 =>  '/img/species-9598-thumbnail.png',
	  9606 =>  '/img/species-9606-thumbnail.png',
	  9615 =>  '/img/species-9615-thumbnail.png',
	  9796 =>  '/img/species-9796-thumbnail.png',
	  9823 =>  '/img/species-9823-thumbnail.png',
	  9913 =>  '/img/species-9913-thumbnail.png',
	  10090 => '/img/species-10090-thumbnail.png',
	  10116 => '/img/species-10116-thumbnail.png',
	  13616 => '/img/species-13616-thumbnail.png',
	  28377 => '/img/species-28377-thumbnail.png',
	  37293 =>  '/img/species-37293-thumbnail.png',
		61621 =>  '/img/species-61621-thumbnail.png',
		61622 =>  '/img/species-61622-thumbnail.png',
		1737458 =>  '/img/species-1737458-thumbnail.png'
	};
}

sub _facet_set { 
  my ( $self, $facets ) = @_;
  my %types =  @{$facets->{locus_type}};
  my %groups = @{$facets->{locus_group}};
	my %species = @{$facets->{species}};

  my (@new_facets, @new_species);
	
  my $species_template = [
  	{
    	name  => 'Black snub-nosed monkey',
    	count => 0
  	},
  	{
    	name  => 'Bonobo',
    	count => 0
  	},
  	{
    	name  => 'Capuchin',
    	count => 0
  	},
    {
      name  => 'Chimpanzee',
      count => 0					
    },
    {
      name  => 'Crab-eating macaque',
      count => 0
    },
    {
      name  => 'Cow',
      count => 0
    },
    {
      name  => 'Dog',
      count => 0
    },
  	{
    	name  => 'Golden snub-nosed monkey',
    	count => 0
  	},
    {
      name  => 'Horse',
      count => 0
    },
  	{
    	name  => "Ma's night monkey",
    	count => 0
  	}
  ];
	
  foreach my $doc_type (@{$species_template}){ 
    if (exists $species{lc $doc_type->{name}}){
				
      $doc_type->{count} = $species{lc $doc_type->{name}};
			if ($doc_type->{count} > 0) {
 				push @new_species,  $doc_type;
			}		
    }
  }
	
	$facets->{displaySpecies} = \@new_species;
	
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
  $self->{facets} = $facets;
}

sub _build_solr_url {
  my $self = shift;
  
  my $search_url = sprintf(
    '%s:%d/solr/symbols%s/quick_search?q=%s&defType=edismax&tie=0.2&wt=json&hl=true&hl.simple.pre=<span+class="highlight">&hl.simple.post=</span>&facet=true&facet.field=species&facet.field=locus_type&facet.field=locus_group&facet.mincount=1&start=%d&rows=%d',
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
  
  $self->facets($self->solr_result->{facet_counts}->{facet_fields});
 
  my @docs; 
  foreach my $doc (@{$self->solr_result->{response}->{docs}}){
    push @docs, VGNC::Solr::Doc::QuickGeneSearch->new($doc, $self->solr_result->{highlighting}, $self->images);
  }

  $self->documents(\@docs);
}

__PACKAGE__->meta->make_immutable;