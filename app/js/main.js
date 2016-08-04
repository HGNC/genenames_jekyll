/*global $:false */
$(document).ready(
  function(){
    /*$('ul.sf-menu').superfish();
    $('input, textarea').placeholder();
    var $cs = $('.styled').customSelect();
    */
    var message = [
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
      policyURL: 'http://www.ebi.ac.uk/about/terms-of-use'
    });

    var $trigger = $('#toctitle a');
    var $icon = $('#toctitle i');
    var $panel = $('#toc-container .panel-body');
    $trigger.on('click', function() {
      $icon.toggleClass('fa-caret-square-o-up fa-caret-square-o-down');
      $panel.toggle();
    });
  }
);