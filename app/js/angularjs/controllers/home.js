/*global angular:false */
var hgncApp = angular.module('hgncApp', [
  'hgnc.searchBar'
]);

hgncApp.config(function($interpolateProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
});

hgncApp.controller('BasicStatCtrl', ['$scope', '$http', function ($scope, $http) {
  'use strict';
  $scope.url = '/cgi-bin/ajax/locus-group-basic-stats';

  $scope.fetchContent = function() {
    $http.get($scope.url).then(function(result){
      $scope.stats = result.data;
    });
  };
  
  $scope.fetchContent();
}]);