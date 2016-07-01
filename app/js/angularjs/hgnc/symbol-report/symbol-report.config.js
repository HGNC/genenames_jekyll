angular.module('hgnc.symbolReport').config(config);

config.$inject = ['$interpolateProvider'];

function config($interpolateProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
}
