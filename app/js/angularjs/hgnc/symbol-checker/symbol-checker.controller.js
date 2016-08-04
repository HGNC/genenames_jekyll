/*global angular:false */
angular.module('hgnc.symbolChecker')
       .constant('Modernizr', Modernizr);

angular.module('hgnc.symbolChecker')
       .controller('SymbolCheckerCtrl', SymbolCheckerCtrl);

SymbolCheckerCtrl.$inject = [
  '$scope', 'Modernizr', '$log', '$exceptionHandler',
  'symbolCheckerService', 'NgTableParams', 'usSpinnerService'
];

function SymbolCheckerCtrl(
  $scope, Modernizr, $log, $exceptionHandler,
  symbolCheckerService, NgTableParams, usSpinnerService
){
  var vm = this;
  
  vm.browser = {
    supportsFileReading: Modernizr.filereader
  };
  
  vm.spin = false;

  vm.reset = function(){
    vm.case = 'insensitive';
    vm.output = 'html';
    vm.approved = true;
    vm.previous = true;
    vm.synonym = true;
    vm.withdrawn = true;
    vm.unmatched = true;
    vm.message = undefined;
    vm.queries = [];
    vm.query = undefined;
    vm.data = undefined;
    vm.error = undefined;
    angular.element('input[type=\'file\']').val(null);
  };

  vm.send = function(){
    vm.error = undefined;
    vm.message = undefined;
    vm.data = undefined;
    vm.spin = true;
    symbolCheckerService.submit({
        case:      vm.case,
        output:    vm.output,
        approved:  vm.approved,
        previous:  vm.previous,
        synonyms:  vm.synonym,
        withdrawn: vm.withdrawn,
        unmatched: vm.unmatched,
        queries:   vm.queries
      }).then(function(response){
        vm.data = response.data;
        vm.spin = false;
        if (! vm.data){
          if(response.status !== 204){
            $exceptionHandler('Unknown error. No status returned');
          } else {
            vm.message = 'No results found for any of the symbols provided';
          }
        } else {
          var data = vm.data;
          vm.tableParams = new NgTableParams({}, { dataset: data});
        }
      }).catch(function(error){
        vm.spin = false;
        vm.error = error.statusText;
        $exceptionHandler(error);
      });
  };

  vm.reset();
  
  $scope.$watch('vm.query', function(newVal, oldVal){
    if(typeof newVal !== 'undefined' && /\S/.test(newVal)){
      vm.queries = [];
      angular.element('input[type=\'file\']').val(null);
      var queryStr = newVal.replace(/^\s+|\s+$/gm,'');
      vm.queries = queryStr.replace( /,\s*|\s+/g, ' ' ).split( ' ' );
    }
  }, true);
}