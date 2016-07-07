/*global angular:false */
angular.module('hgnc.customDownloads').config(config);

config.$inject = ['$interpolateProvider'];

function config($interpolateProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
}