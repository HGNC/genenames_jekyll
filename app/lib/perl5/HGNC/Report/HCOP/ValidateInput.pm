package HGNC::Report::HCOP::ValidateInput;

use Moose;
use Modern::Perl '2010';
use namespace::autoclean;

has request => (
  is => 'ro',
  isa => 'Apache2::Request',
  required  => 1, 
);

has query => (
  is      => 'rw',
  isa     => 'Maybe[Str]',
  lazy    => 1,
  init_arg  => undef,
  builder   => '_set_query',
);

has query_type => (
  is      => 'rw',
  isa     => 'Str',
  lazy      => 1,
  init_arg  => undef,
  builder   => '_set_query_type',
);  

has query_species => (
  is    => 'rw',
  isa   => 'Str',
  default => '9606',
);

has target_species => (
  is    => 'rw',
  isa   => 'Maybe[ArrayRef]',
  init_arg => undef,
);

has input_error => (
  is    => 'rw',
  isa   => 'Maybe[HashRef]',
  init_arg => undef,
);

has warnings => (
  is      => 'rw',
  isa     => 'Maybe[HashRef]',
  init_arg  => undef,
);

has problematic_ids => (
  is      => 'rw',
  isa     => 'Maybe[HashRef]',
  init_arg  => undef,
);

#============================================================================================
# methods
#============================================================================================
sub _set_species {
  my $self = shift;
  
  my $query_species = $self->request->param( 'q_tax_id' );
  my @target_species = $self->request->param('t_tax_id');
  
  if ( !$query_species) { 
    $self->_add_error('q_tax_id', 'No primary_species provided.');
    return;
  } 

  if ( !@target_species) {
    $self->_add_error('t_tax_id', 'No target_species provided.');
    return;   
  } 

  my $valid_species = $self->_check_valid_species_pair($query_species, \@target_species);
  
  if ($valid_species){
    $self->query_species($query_species); 
    @target_species = ('Any') if $target_species[0] eq 'all';   
    $self->target_species(\@target_species);
  } else { # Default to Human vs. Any
    $self->_add_warning('Species', "Could not parse species pair, defaulting to Human vs. Any.");
    @target_species = ('Any');
    $self->target_species(\@target_species);
    $self->query_species('9606');
  } 

}

sub _set_query {
  my $self = shift;
  my $query = $self->request->param('q');

  if(!$query) {
    $self->_add_error('query', "No query identifiers were provided.");
    return;
  }   

  $query = $self->_validate_query_string($query);
  
  $query =~ s/MGI:|RGD:|HGNC:|SGD:|XENBASE:|ZFIN:|CGNC:|BGD://g;
  return $query;
}

sub _set_query_type {
  my $self = shift;
  my $query_type = $self->request->param('q_type');
  my $error_text = "Could not identify which type of input was provided.";

  if (!$query_type) {
    $self->_add_error('query_type', $error_text);
    return undef;
  } 

  my @types = qw(
    hgnc
    symbol
    egene
    mgi
    name
    ensembl
    rgd
    sgd
    xenbase
    flybase
    zfin
  );
  
  if ( grep { $_ eq $query_type } @types ){   
    return $query_type;
  } else {
    $self->_add_error('query_type', $error_text);
    return;
  } 
}

sub _validate_query_string {
  my ($self, $query_string) = @_;
  my $query_species = $self->query_species; 
  my $target_species = $self->target_species;
  my $query_type = $self->query_type;
  
  my %problematic_ids;
  my %query_type_lookup = (
    symbol  =>  ['Approved symbol(s)', [9606, 10090, 10116, 7955, 4932, 6239, 7227, 8364, 9031, 9913] ],
    name    =>  ['Approved name contains', [9606, 10090, 10116, 7955, 4932, 6239, 7227, 8364, 9031, 9913] ],
    hgnc    =>  ['HGNC ID(s)', [9606] ],
    egene   =>  ['EntrezGene ID(s)', ['All'] ],
    mgi     =>  ['MGI ID(s)', [10090] ],
    rgd     =>  ['RGD ID(s)', [10116] ],
    zfin    =>  ['ZFIN ID(s)', [7955] ],
    xenbase =>  ['Xenbase ID(s)', [8364] ],
    sgd     =>  ['SGD ID(s)', [4932] ],
    flybase =>  ['FlyBase ID(s)', [7227] ],           
    ensembl =>  ['Ensembl Gene ID(s)', ['All'] ]                
  );

  my $valid;

  # First check that match type supplied is valid for the specified query species

  my %species_alias_lookup = (
    9606  => 'Human',
    9598  => 'Chimp',
    9544  => 'Macaque',
    10090 => 'Mouse',
    10116 => 'Rat',
    9615  => 'Dog',
    9796  => 'Horse',
    9913  => 'Cow',
    9823  => 'Pig',
    13616 => 'Opossum',
    9258  => 'Platypus',
    9031  => 'Chicken',
    28377 => 'Anole lizard',
    8364  => 'Xenopus',
    7955  => 'Zebrafish',
    6239  => 'C.elegans',
    7227  => 'Fruitfly',
    4932  => 'S.cerevisiae' 
  );
  
  foreach my $source (keys %query_type_lookup) { 
    next unless $query_type eq $source;
    my @valid_species = @{$query_type_lookup{$source}->[1]};
    next if $valid_species[0] eq 'All';
    
    if ( grep /^$query_species$/, @valid_species ) {
      next;
    }
    else {
      my $species_name = $species_alias_lookup{$query_species};
      my @valid_species_names;
      foreach my $sp (@valid_species){ push @valid_species_names, $species_alias_lookup{$sp}; }       
      my $valid_species_str = join "', '", @valid_species_names;

      my $error = sprintf(
        q{%s match type was selected but the query species selected '%s' is not valid for this match type. You must select '%s' as the query species to search with %s. }, 
        $query_type_lookup{$source}->[0], 
        $species_name, 
        $valid_species_str, 
        $query_type_lookup{$source}->[0] 
      );
      $self->_add_error('query_string', $error);
    }
  }  
   
  # Next check identifiers do not belong to a source that is not the one specified.

  my %query_type_regex_lookup = (
    'mgi'     => 'MGI:\d+\s*',
    'hgnc'    => 'HGNC:\d+\s*', 
    'rgd'     => 'RGD:\d+\s*',
    'sgd'     => 'SGD:\d+\s*',
    'cgnc'    => 'CGNC:\d+\s*',
    'bgd'     => 'BGD:\d+\s*',
    'zfin'    => 'ZFIN:\d+\s*',
    'xenbase' => 'XENBASE:\d+\s*' 
  ); 
  
  foreach my $query_type_key ( keys %query_type_regex_lookup ){
    next if $query_type_key eq $query_type;
    my $regex = $query_type_regex_lookup{$query_type_key};

    if ( $query_string =~/$regex/i ){
      my @problem_ids;
      while ( $query_string =~/$regex/ig ) {
        push @problem_ids, $1;
        $query_string =~s/$1//;
      }
      
      if (@problem_ids){
        my $problem = sprintf(
          q{The following %s identifiers were supplied, but match type is '%s', not '%s'},
          $query_type_lookup{$query_type_key},
          $query_type_lookup{$query_type},
          $query_type_lookup{$query_type_key}
        );
        $problematic_ids{$problem} = \@problem_ids;
      }
    }  
  }

  $self->problematic_ids(\%problematic_ids);
  return $query_string; 
}

sub _check_valid_species_pair {
  my ($self, $query_species, $target_species) = @_;
  my $species_data = {
    1   => ['Human', 9606],
    2   => ['Chimp', 9598],
    3   => ['Macaque', 9544],
    4   => ['Mouse', 10090],
    5   => ['Rat', 10116],
    6   => ['Dog', 9615],
    7   => ['Horse', 9796],
    8   => ['Cow', 9913],
    9   => ['Pig', 9823],
    10  => ['Opossum', 13616],
    11  => ['Platypus', 9258],
    12  => ['Chicken', 9031],
    13  => ['Anole lizard', 28377],
    14  => ['Xenopus', 8364],
    15  => ['Zebrafish', 7955],
    16  => ['C.elegans', 6239],
    17  => ['Fruitfly', 7227],
    18  => ['S.cerevisiae', 4932],
  };

  return 1 if $query_species == 9606 and $target_species->[0] eq 'all';
  my $valid_species = 1;
  
  if ($query_species == 9606){
    my %valid;
    foreach my $species (values %{$species_data} ){
      $valid{$species->[1]}  = $species->[0];
    }
    my @valid_sp = keys %valid;
    foreach my $target (@{$target_species}) {
      return 0 if $target == 9606;
      if ( grep ( /^$target$/, @valid_sp ) ){
        $valid_species = 1;
      }
      else {
        $valid_species = 0;
        last;
      }
    }
  }
  else {
    $valid_species = 0;
    foreach my $species (values %{$species_data} ){
      if ($species->[1] == $query_species && $target_species->[0] == 9606 ){
        $valid_species = 1;
        last;
      }
    }
  } 
  return $valid_species;
}


sub _add_error {
  my ($self, $error_field, $message) = @_;
  my $errors = $self->input_error ? $self->input_error : {};
  $errors->{$error_field} = $message; 
  $self->input_error($errors);
}

sub _add_warning {
  my ($self, $warning_class, $message) = @_; 
  my $warnings = $self->warnings ? $self->warnings : {};
  $warnings->{$warning_class} = $message;
  $self->warnings($warnings);
}


sub BUILD {
  my $self = shift;
  $self->_set_species;
  $self->query;
  $self->query_type;
}

__PACKAGE__->meta->make_immutable;
1;
