angular.module('hgnc.downloadFiles').config(config);

config.$inject = ['$interpolateProvider'];

function config($interpolateProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
}