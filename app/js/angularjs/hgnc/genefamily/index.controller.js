/*global angular:false */
angular.module('hgnc.genefamilyIndex')
       .controller('GenefamilyIndexCtrl', GenefamilyIndexCtrl);

GenefamilyIndexCtrl.$inject = ['$scope', '$log', '$exceptionHandler', 'genefamilyIndexService', 'NgTableParams', 'usSpinnerService'];

function GenefamilyIndexCtrl($scope, $log, $exceptionHandler, genefamilyIndexService, NgTableParams, usSpinnerService){
  var vm = this;
  vm.spin = false;
  
  vm.fetchAdvisors = function(){
    vm.error = undefined;
    vm.message = undefined;
    vm.data = undefined;
    vm.spin = true;
    genefamilyIndexService.getAllFamilies()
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