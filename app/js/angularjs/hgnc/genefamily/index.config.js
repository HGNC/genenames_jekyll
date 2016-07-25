/*global angular:false */
angular.module('hgnc.genefamilyIndex').config(config);

config.$inject = ['$interpolateProvider', '$locationProvider'];

function config($interpolateProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
  $locationProvider.hashPrefix('!');
}