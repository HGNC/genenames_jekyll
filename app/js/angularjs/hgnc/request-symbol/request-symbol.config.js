/*global angular:false */
angular.module('hgnc.requestSymbol').config(config);
config.$inject = ['$interpolateProvider', 'noCAPTCHAProvider', '$locationProvider'];
function config($interpolateProvider, noCAPTCHAProvider, $locationProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
  $locationProvider.hashPrefix('!');
  noCaptchaProvider.setSiteKey('6Le_9yATAAAAAIryRz1D9EkDVrpJpdFzhbTevl5K');
}