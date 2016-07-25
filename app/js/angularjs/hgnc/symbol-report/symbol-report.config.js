angular.module('hgnc.symbolReport').config(config);

config.$inject = ['$interpolateProvider', '$locationProvider'];

function config($interpolateProvider, $locationProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
  $locationProvider.hashPrefix('!');
}
