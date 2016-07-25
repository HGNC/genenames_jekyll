/*global angular:false */
angular.module('hgnc.downloadFiles').config(config);
config.$inject = ['$interpolateProvider', '$locationProvider'];
function config($interpolateProvider, $locationProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
  $locationProvider.hashPrefix('!');
}