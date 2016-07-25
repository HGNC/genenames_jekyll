/*global angular:false */
angular.module('hgnc.home').config(config);

config.$inject = ['$interpolateProvider', '$locationProvider'];

function config($interpolateProvider, $locationProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
  $locationProvider.hashPrefix('!');
}