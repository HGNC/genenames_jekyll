package HGNC::CaptchaForm::Feedback;

use Modern::Perl '2010';
use Moose;
use LWP::UserAgent;
use JSON;
use Carp qw(croak);
use HGNC::Mailer;
use namespace::autoclean;


has errors => (
  isa       => 'Maybe[ArrayRef]',
  is        => 'rw',
  predicate => 'has_errors',
  default   => undef
);

has email => (
  isa => 'Maybe[Str]',
  is => 'ro',
  required => 1,
  trigger => \&_test_email,
  default  => undef
);

has newsletter => (
  isa => 'Maybe[Str]',
  is => 'ro',
  default  => 'no'
);

has feedback => (
  isa     => 'Maybe[Str]',
  is      => 'ro',  
  required => 1,
  default => '',
  trigger => \&_test_feedback,
);

has name => (
  isa      => 'Maybe[Str]',
  is       => 'ro',
  default  => ''
);

has recaptcha => (
  isa      => 'Maybe[Str]',
  is       => 'ro',
  trigger  => \&_test_recaptcha,
  default  => '',
  required => 1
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

sub _test_feedback {
  my ($self, $feedback) = @_;
  $self->_add_error('Feedback', 'Not provided') unless $feedback =~ m/(.*\w.*)/s;
}



sub BUILD {
  my $self = shift;
  unless($self->has_errors){
    my $message = sprintf "Submitter: %s\nNewsletter: %s\n\nFeedback:\n%s",
                          $self->name,
                          $self->newsletter,
                          $self->feedback;
    my $subject = sprintf 'Feedback from %s', $self->email;
    HGNC::Mailer->new(
      to      => 'hgnc@genenames.org',
      #to      => 'kris@ebi.ac.uk',
      from    => $self->email,
      subject => $subject,
      message => $message
    )->send;
  }
}

__PACKAGE__->meta->make_immutable;