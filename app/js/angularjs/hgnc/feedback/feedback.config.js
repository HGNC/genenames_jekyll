/*global angular:false */
angular.module('hgnc.feedback')
  .config(['noCAPTCHAProvider', function (noCaptchaProvider) {
    noCaptchaProvider.setSiteKey('6Le_9yATAAAAAIryRz1D9EkDVrpJpdFzhbTevl5K');
  }
]);