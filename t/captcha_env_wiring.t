#!/usr/bin/env perl
#
# Integration drift guard: HGNC::CaptchaForm (VGNC live) reads its
# reCAPTCHA Enterprise credentials from %ENV at request time:
#   VGNC_RECAPTCHA_PROJECT_ID, VGNC_RECAPTCHA_API_KEY,
#   VGNC_RECAPTCHA_SITE_KEY
# Under mod_perl the container environment only reaches request-time
# %ENV if the server config PerlPassEnv's the variable, and the local
# live-stack docker-compose only provides it via the webserver
# environment block. This test pins that wiring so none of the three
# sides can drift silently.
# Mirrors hgnc-live t/captcha_env_wiring.t with VGNC_-prefixed
# variable names; live_templ.conf has ONE global PerlPassEnv block
# shared by both vhosts.
use strict;
use warnings;
use FindBin qw($Bin);

use Test::More;

my $conf_file    = "$Bin/../../conf.d/live_templ.conf";
my $compose_file = "$Bin/../../../docker-compose.yml";
my $sample_env   = "$Bin/../../../sample.env";

sub slurp {
  my ($path) = @_;
  open my $fh, '<', $path or die "cannot read $path: $!";
  my $content = do { local $/; <$fh> };
  close $fh;
  return $content;
}

my $conf    = slurp($conf_file);
my $compose = eval { slurp($compose_file) };    # may not exist in submodule-only checkouts
my $sample  = eval { slurp($sample_env) };

my @vars = qw(
  VGNC_RECAPTCHA_PROJECT_ID
  VGNC_RECAPTCHA_API_KEY
  VGNC_RECAPTCHA_SITE_KEY
);

for my $var (@vars) {
  my $passes = () = $conf =~ /^\s*PerlPassEnv $var$/mg;
  is $passes, 1, "PerlPassEnv $var present in the global server config"
    or diag "found $passes occurrences (expected 1: live_templ.conf has a single shared PerlPassEnv block)";
}

SKIP: {
  skip 'docker-compose.yml not present', scalar(@vars) unless defined $compose;
  for my $var (@vars) {
    like $compose, qr/$var=\$\{$var\}/,
      "docker-compose passes $var to the webserver";
  }
}

SKIP: {
  skip 'sample.env not present', scalar(@vars) unless defined $sample;
  for my $var (@vars) {
    like $sample, qr/^$var=/m, "sample.env documents $var";
  }
}

done_testing;
