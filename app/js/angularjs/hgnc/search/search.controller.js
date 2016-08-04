/* jshint maxparams: 12 */
angular.module('hgnc.search')
       .controller('SearchCtrl', SearchCtrl);
SearchCtrl.$inject = [
  '$scope', '$http', '$window', '$location', '$route',
  '$routeParams', '$rootScope', '$log',
  'search', 'urlManip', 'toTrustedHTMLFilter'
];
function SearchCtrl(
  $scope, $http, $window, $location, $route,
  $routeParams, $rootScope, $log,
  search, urlManip, toTrustedHTMLFilter
) {
  'use strict';
  var vm = this;
  vm.params = $location.search();
  vm.params.rows  = vm.params.rows  || 10;
  vm.params.start = vm.params.start || 0;
  vm.updateRows = alterNumResults;

  vm.spin = false;
  
  getResult();

  function getResult(){
    vm.spin = true;
    search.getResult()
      .then(function(data) {
        vm.data = data;
        vm.spin = false;
      })
      .catch(function(error){
        vm.spin = false;
        $window.alert('Failed: ' + error);
      });  
  }

  function alterNumResults (option){
    vm.spin = true;
    search.getMoreRows(option)
      .then(function(data) {
        vm.spin = false;
        vm.data = data;
        urlManip.changeURLParam('rows', option.id, false);
        vm.params.start = vm.params.start - (vm.params.start % parseInt(option.id));
        urlManip.changeURLParam('start', vm.params.start, false);
      })
      .catch(function(error){
        vm.spin = false;
        $window.alert('Failed: ' + error);
      });
  }
}