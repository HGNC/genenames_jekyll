package HGNC::CaptchaForm::RequestSymbol;

use Modern::Perl '2010';
use Moose;
use Apache2::RequestUtil;
use Apache2::Request;
use Apache2::Const -compile => qw(HTTP_BAD_REQUEST OK DONE);
use LWP::UserAgent;
use JSON;
use Carp qw(croak);

use HGNC::Mailer;

has errors => (
  isa       => 'Maybe[ArrayRef]',
  is        => 'rw',
  lazy      => 1,
  predicate => 'has_errors',
  init_arg  => undef,
  default   => undef
);

has family_name => (
  isa      => 'Maybe[Str]',
  is       => 'rw',
  init_arg => undef,
  default  => '',
  lazy     => 1
);

has first_name => (
  isa      => 'Maybe[Str]',
  is       => 'rw',
  init_arg => undef,
  default  => '',
  lazy     => 1
);

has email => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  trigger => \&_test_email,
  init_arg => undef,
  default  => ''
);

has affiliation => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  init_arg => undef,
  default  => ''
);

has pub_status => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  init_arg => undef,
  default  => ''
);

has pub_info => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  init_arg => undef,
  default  => ''
);

has symbol => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  init_arg => undef,
  trigger => \&_test_symbol,
  default  => ''
);

has gene_name => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  init_arg => undef,
  default  => ''
);

has species => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  init_arg => undef,
  default  => ''
);

has chrm => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  init_arg => undef,
  default  => ''
);

has alias => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  init_arg => undef,
  default  => ''
);

has  => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  init_arg => undef,
  default  => ''
);

has ext_gene_id => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  init_arg => undef,
  default  => ''
);

has seq_acc_id => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  init_arg => undef,
  default  => ''
);

has dna_seq => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  init_arg => undef,
  default  => ''
);

has prot_seq => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  init_arg => undef,
  default  => ''
);

has comments => (
  isa => 'Maybe[Str]',
  is => 'rw',
  lazy => 1,
  init_arg => undef,
  default  => ''
);

has recaptcha => (
  isa      => 'Maybe[Str]',
  is       => 'rw',
  init_arg => undef,
  trigger  => \&_test_recaptcha,
  default  => '',
  lazy     => 1
);

sub _add_error {
  my ($self, $key, $message) = @_;
  my $err = sprintf('%s. %s', $key, $message);
  if($self->has_errors){
    push @{$self->{errors}}, $err;
  }
  else{
    my @errors = ($err);
    $self->errors(\@errors);
  }
}

sub _test_recaptcha {
  my ($self, $recap_response) = @_;
  if($recap_response){
    my $secret_key = '6Le_9yATAAAAADhL28RSkT7C2XoNt0WUG3yPO6UP';
    my $url = 'https://www.google.com/recaptcha/api/siteverify';
    my $ua = LWP::UserAgent->new;
    $ua->proxy(['http', 'https'], 'http://www-proxy.ebi.ac.uk:3128/');
    my $response = $ua->post($url, [ secret => $secret_key, response => $recap_response ]);
    croak "Error: ", $response->status_line unless $response->is_success;
    my $content = $response->content;
    my $google_recap = JSON->new->utf8->decode($content);
    unless($google_recap->{success}){
      $self->_add_error('Recaptcha', 'Invalid recaptcha response');
    }
  }
  else {
    $self->_add_error('Recaptcha', 'Not provided');
  }
}

sub _test_email {
  my ($self, $email) = @_;
  if($email){
    unless (Email::Valid->address($email)){
      $self->_add_error('Email', "$email is an invalid email address");
    }
  }
  else {
    $self->_add_error('Email', 'Not provided');
  }
}

sub _test_symbol {
  my ($self, $symbol) = @_;
  $self->_add_error('Proposed gene symbol', 'Not provided') unless $symbol =~ m/(.*\w.*)/s;
}



sub BUILD {
  my $self = shift;
  unless($self->has_errors) {
    my $message_template = join("\n",
      q(First name: %s),
      q(Surname: %s),
      q(Email: %s),
      q(Affiliation: %s),
      q(Species: %s),
      q(Proposed gene symbol: %s),
      q(Proposed gene name/description: %s),
      q(Other names used (aliases/synonyms): %s),
      q(Chromosomal location: %s),
      q(Entrez Gene ID/Ensembl Gene ID: %s),
      q(Sequence accession IDs: %s),
      q(Publication status: %s),
      qq(PMIDs/manuscript details:\n%s\n),
      qq(DNA sequence:\n%s\n),
      qq(Protein sequence:\n%s\n),
      qq(Additional information:\n%s)
    );
    my $message = sprintf $message_template,
                          $self->first_name,
                          $self->family_name,
                          $self->email,
                          $self->affiliation,
                          $self->species,
                          $self->symbol,
                          $self->gene_name,
                          $self->alias,
                          $self->chrm,
                          $self->ext_gene_id,
                          $self->seq_acc_id,
                          $self->pub_status,
                          $self->pub_info,
                          $self->dna_seq,
                          $self->prot_seq,
                          $self->comments;
    my $subject = sprintf 'Gene symbol request: %s', $self->symbol;
    HGNC::Mailer->new(
      #to      => 'hgnc@genenames.org',
      to      => 'kris@ebi.ac.uk',
      from    => $self->email,
      subject => $subject,
      message => $message
    )->send;
  }
}

__PACKAGE__->meta->make_immutable;