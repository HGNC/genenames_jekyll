/*global angular:false */
angular.module('hgnc.feedback')
  .config(['noCAPTCHAProvider', function (noCaptchaProvider) {
    noCaptchaProvider.setSiteKey('***REMOVED_SECRET***');
  }
]);