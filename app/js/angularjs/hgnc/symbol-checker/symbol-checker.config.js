angular.module('hgnc.symbolChecker').config(config);

config.$inject = ['$interpolateProvider', '$locationProvider'];

function config($interpolateProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
  $locationProvider.hashPrefix('!');
}