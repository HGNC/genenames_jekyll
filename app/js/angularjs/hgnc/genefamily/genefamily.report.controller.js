angular.module('hgnc.genefamily')
       .controller('GenefamilySetCtrl', GenefamilySetCtrl);

GenefamilySetCtrl.$inject = ['$scope', '$window', '$log', '$exceptionHandler', '$routeParams', 'NgTableParams', 'usSpinnerService', 'genefamilyService'];

function GenefamilySetCtrl($scope, $window, $log, $exceptionHandler, $routeParams, NgTableParams, usSpinnerService, genefamilyService){
  var vm = this;
  vm.spin = false;
  
  vm.fetchFamily = function(){
    vm.error = undefined;
    vm.message = undefined;
    vm.data = undefined;
    vm.spin = true;
    $routeParams.familyID;

    genefamilyService.getFamily($routeParams.familyID)
      .then(function(response){
        vm.family = response.data;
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
/*
    genefamilyService.getConnections($routeParams.familyID)
      .then(function(response){
        vm.connections = response.data;
        if (! vm.connections){
          if(response.status !== 204){
            $exceptionHandler('Unknown error. No status returned');
          } else {
            vm.connectionsMessage = 'Family connections not found';
          }
        }
      })
      .catch(function(error){
        vm.connectionsError = error.statusText;
        $exceptionHandler(error);
      });

    genefamilyService.getLocusTypeStats($routeParams.familyID)
      .then(function(response){
        vm.locusTypeStats = response.data;
        if (! vm.locusTypeStats){
          if(response.status !== 204){
            $exceptionHandler('Unknown error. No status returned');
          } else {
            vm.locusTypeStatsMessage = 'Family locus types not found';
          }
        }
      })
      .catch(function(error){
        vm.locusTypeStatsError = error.statusText;
        $exceptionHandler(error);
      });

    genefamilyService.getRecursiveLocusTypeStats($routeParams.familyID)
      .then(function(response){
        vm.locusTypeStatsR = response.data;
        if (! vm.connections){
          if(response.status !== 204){
            $exceptionHandler('Unknown error. No status returned');
          } else {
            vm.locusTypeStatsRMessage = 'Family recursive locus types not found';
          }
        }
      })
      .catch(function(error){
        vm.locusTypeStatsRError = error.statusText;
        $exceptionHandler(error);
      });

    genefamilyService.getGenesRecursively($routeParams.familyID)
      .then(function(response){
        vm.genesR = response.data;
        if (! vm.connections){
          if(response.status !== 204){
            $exceptionHandler('Unknown error. No status returned');
          } else {
            vm.genesRMessage = 'Family recursive genes not found';
          }
        }
      })
      .catch(function(error){
        vm.genesRError = error.statusText;
        $exceptionHandler(error);
      });
*/
  };

  vm.fetchFamily();
}