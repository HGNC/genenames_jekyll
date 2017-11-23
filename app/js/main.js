import $ from './jquery.cookiebar';

$(document).ready(
  function(){
    const message = [
      'This website uses cookies.',
      'By continuing to browse this site,',
      'you are agreeing to the use of our site cookies.'
    ].join(' ');
    $.cookieBar({
      fixed: false,
      bottom: false,
      message: message,
      policyButton: true,
      policyText: 'Privacy Policy',
      policyURL: 'https://www.ebi.ac.uk/about/terms-of-use'
    });

    const $trigger = $('#toctitle a');
    const $icon = $('#toctitle i');
    const $panel = $('#toc-container .panel-body');
    $trigger.on('click', function() {
      $icon.toggleClass('fa-caret-square-o-up fa-caret-square-o-down');
      $panel.toggle();
    });
  }
);