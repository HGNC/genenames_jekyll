/*global angular:false */
angular.module('hgnc.customDownloads').config(config);

config.$inject = ['$interpolateProvider', '$locationProvider'];

function config($interpolateProvider, $locationProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
  //$locationProvider.html5Mode(true);
  $locationProvider.hashPrefix('!');
}