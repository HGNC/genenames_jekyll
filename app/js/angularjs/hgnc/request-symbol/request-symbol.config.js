/*global angular:false */
angular.module('hgnc.requestSymbol')
  .config(['noCAPTCHAProvider', function (noCaptchaProvider) {
    noCaptchaProvider.setSiteKey('***REMOVED_SECRET***');
  }
]);