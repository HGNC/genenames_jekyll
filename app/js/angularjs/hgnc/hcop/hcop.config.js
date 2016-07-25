/*global angular:false */
angular.module('hgnc.hcop').config(config);
config.$inject = ['$interpolateProvider', '$locationProvider'];
function config($interpolateProvider, $locationProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
  $locationProvider.hashPrefix('!');
}