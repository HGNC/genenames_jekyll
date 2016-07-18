/*global angular:false */
angular.module('hgnc.genefamiliesIndex').config(config);

config.$inject = ['$interpolateProvider'];

function config($interpolateProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
}