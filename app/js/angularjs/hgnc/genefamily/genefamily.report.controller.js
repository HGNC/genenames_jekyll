angular.module('hgnc.genefamily')
       .controller('GenefamilyReportCtrl', GenefamilyReportCtrl);

GenefamilyReportCtrl.$inject = ['$scope', '$window', '$log', '$exceptionHandler', '$routeParams', 'NgTableParams', 'usSpinnerService', 'genefamilyService'];

function GenefamilyReportCtrl($scope, $window, $log, $exceptionHandler, $routeParams, NgTableParams, usSpinnerService, genefamilyService){
  var vm = this;
  vm.spin = false;
  
  vm.fetchFamily = function(){
    vm.error = undefined;
    vm.message = undefined;
    vm.data = undefined;
    vm.spin = true;
    
    genefamilyService.getFamily($routeParams.familyID)
      .then(function(response){
        vm.family = response.data;
        if(vm.family.subFamilies){
          vm.subHalf = Math.ceil(vm.family.subFamilies.length / 2);
        }
        vm.spin = false;
        if (! vm.family){
          if(response.status !== 204){
            $exceptionHandler('Unknown error. No status returned');
          } else {
            vm.familyMessage = 'Family not found';
          }
        } else {
          $log.info(vm.family);
          $window.document.title = vm.family.familyName + ' | HUGO Gene Nomenclature Committee';
        }
      })
      .catch(function(error){
        vm.spin = false;
        vm.familyError = error.statusText;
        $exceptionHandler(error);
      });
  };

  vm.fetchFamily();
}