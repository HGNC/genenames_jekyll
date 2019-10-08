package VGNC::CaptchaForm::Feedback;

use Modern::Perl '2010';
use Moose;
use HGNC::Mailer;
use Email::Valid;
use namespace::autoclean;

extends 'HGNC::CaptchaForm::Feedback';

sub BUILD {
  my $self = shift;
  unless($self->errors || $self->is_test){
    my $message = sprintf "Submitter: %s\nNewsletter: %s\nConsent: %s\n\nFeedback:\n%s",
                          $self->name,
                          $self->newsletter,
                          $self->consent,
                          $self->feedback;
    my $subject = sprintf 'Feedback from %s', $self->email;
    #warn "sending email";
    HGNC::Mailer->new(
      to      => 'vgnc@genenames.org',
      from    => $self->email,
      subject => $subject,
      message => $message
    )->send;
  }
  if ($self->is_test){
    my @errors = grep {! m/^Recaptcha/} @{$self->errors};
    if(scalar @errors){
      $self->{errors} = \@errors;
    }
    else {
      $self->{errors} = undef;
      $self->clear_errors;
    }
  }
}

__PACKAGE__->meta->make_immutable;