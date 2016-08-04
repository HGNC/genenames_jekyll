/*global angular:false */
angular.module('hgnc.requestSymbol').config(config);
config.$inject = ['$interpolateProvider', 'noCAPTCHAProvider', '$locationProvider'];
function config($interpolateProvider, noCaptchaProvider, $locationProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
  $locationProvider.hashPrefix('!');
  noCaptchaProvider.setSiteKey('***REMOVED_SECRET***');
}