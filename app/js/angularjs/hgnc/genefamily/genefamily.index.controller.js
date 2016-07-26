/*global angular:false */
angular.module('hgnc.genefamily')
       .controller('GenefamilyIndexCtrl', GenefamilyIndexCtrl);

GenefamilyIndexCtrl.$inject = ['$scope', '$window', '$log', '$exceptionHandler', 'genefamilyService', 'NgTableParams', 'usSpinnerService'];

function GenefamilyIndexCtrl($scope, $window, $log, $exceptionHandler, genefamilyService, NgTableParams, usSpinnerService){
  var vm = this;
  vm.spin = false;
  $window.document.title = 'Gene family index | HUGO Gene Nomenclature Committee';
  
  vm.fetchAdvisors = function(){
    vm.error = undefined;
    vm.message = undefined;
    vm.data = undefined;
    vm.spin = true;
    genefamilyService.getFamilyIndex()
      .then(function(response){
        vm.data = response.data;
        vm.spin = false;
        if (! vm.data){
          if(response.status !== 204){
            $exceptionHandler('Unknown error. No status returned');
          } else {
            vm.message = 'No advisors found';
          }
        } else {
          var data = vm.data;
          vm.tableParams = new NgTableParams({count: 25}, {dataset: data});
          $log.info(vm.tableParams.total());
        }
      })
      .catch(function(error){
        vm.spin = false;
        vm.error = error.statusText;
        $exceptionHandler(error);
      });
  };

  vm.fetchAdvisors();
}