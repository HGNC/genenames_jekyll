/*global angular:false */

angular.module('hgnc.searchBar')
       .controller('SearchBarCtrl', SearchBarCtrl);

SearchBarCtrl.$inject = ['$scope', '$window', '$location'];

function SearchBarCtrl($scope, $window, $location){
  'use strict';
  var vm = this;

  if($location.search().query){
    vm.query = $location.search().query;
  } else {
    vm.query = '';
  }

  vm.rowOptions = [
    {value: 'all',      name: 'Search all'},
    {value: 'genes',    name: 'Gene reports'},
    {value: 'families', name: 'Family reports'},
    {value: 'site',     name: 'Other pages'}
  ];
  vm.selectedRowOption = {value: 'all', name: 'Search all'};
  

  vm.location = $location;
  $scope.$watch( 'vm.location.url()', function( url ) {
    var patt = /\/tools\/search/;
    if(patt.test($location.absUrl())){
      switch($location.path()){
        case '/':
          vm.selectedRowOption = {value: 'all', name: 'Search all'};
          break;
        case '/all':
          vm.selectedRowOption = {value: 'all', name: 'Search all'};
          break;
        case '/genes':
          vm.selectedRowOption = {value: 'genes', name: 'Gene reports'};
          break;
        case '/families':
          vm.selectedRowOption = {value: 'families', name: 'Family reports'};
          break;
        case '/site':
          vm.selectedRowOption = {value: 'site', name: 'Other pages'};
          break;
      }
    }
  });

  vm.search = function(option, query) {
    switch(option.value){
      case 'all':
        $window.location.href = '/tools/search/#!/all?query='+query;
        break;
      case 'genes':
        $window.location.href = '/tools/search/#!/genes?query='+query;
        break;
      case 'families':
        $window.location.href = '/tools/search/#!/families?query='+query;
        break;
      case 'site':
        $window.location.href = '/tools/search/#!/site?query='+query;
        break;
    }
    return;
  };

  vm.keypressSearch = function(keyEvent, option, query) {
    if (keyEvent.which === 13){
      vm.search(option, query);
    }
  };
}