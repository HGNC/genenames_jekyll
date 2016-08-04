/*global angular:false */
angular.module('hgnc.specialistAdvisors')
       .controller('SpecialistAdvisorsCtrl', SpecialistAdvisorsCtrl);

SpecialistAdvisorsCtrl.$inject = [
  '$scope', '$log', '$exceptionHandler',
  'specialistAdvisorsService', 'NgTableParams', 'usSpinnerService'
];

function SpecialistAdvisorsCtrl(
  $scope, $log, $exceptionHandler,
  specialistAdvisorsService, NgTableParams, usSpinnerService
){
  var vm = this;
  vm.spin = false;
  
  vm.fetchAdvisors = function(){
    vm.error = undefined;
    vm.message = undefined;
    vm.data = undefined;
    vm.spin = true;
    specialistAdvisorsService.getAllAdvisors()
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
          for (var i = 0; i < data.length; i++) {
            var advisorText = '';
            for (var j = 0; j < data[i].advisors.length; j++) {
              advisorText += data[i].advisors[j].name;
              advisorText += ' ';
              advisorText += data[i].advisors[j].address;
              advisorText += ' ';
            }
            data[i].advisorText = advisorText;
            
          }
          
          vm.tableParams = new NgTableParams({count: 25}, {dataset: data});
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