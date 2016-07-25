/*global angular:false */
angular.module('hgnc.specialistAdvisors').config(config);

config.$inject = ['$interpolateProvider', '$locationProvider'];

function config($interpolateProvider, $locationProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
  $locationProvider.hashPrefix('!');
}