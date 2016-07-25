/*global angular:false */
angular.module('hgnc.feedback').config(config);
config.$inject = ['$interpolateProvider', 'noCAPTCHAProvider', '$locationProvider'];
function config($interpolateProvider, noCAPTCHAProvider, $locationProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
  $locationProvider.hashPrefix('!');
  noCaptchaProvider.setSiteKey('***REMOVED_SECRET***');
}