/*global angular:false */
angular.module('hgnc.specialistAdvisors').config(config);

config.$inject = ['$interpolateProvider'];

function config($interpolateProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
}