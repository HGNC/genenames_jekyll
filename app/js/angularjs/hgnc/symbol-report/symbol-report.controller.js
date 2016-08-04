angular
  .module('hgnc.symbolReport')
  .controller('SymbolReportCtrl', SymbolReportCtrl);

SymbolReportCtrl.$inject = ['$scope', '$location', '$window', '$exceptionHandler', 'symbolReport', '$log'];

function SymbolReportCtrl ($scope, $location, $window, $exceptionHandler, symbolReport, $log){
  'use strict';
  
  var vm = this;
  vm.headTitle = 'Gene symbol report | HUGO Gene Nomenclature Committee';
  vm.data = false;
  vm.spin = false;
  vm.hgncID = 0;

  $scope.location = $location;
  $scope.$watch( 'location.url()', function( url ) {
    try{    
      var param = symbolReport.getParam();
      vm.spin = true;
      symbolReport.getReport(param)
                  .then(function(data){
                    vm.spin = false;
                    vm.data = data;
                    if (! vm.data){
                      throw 'No results found!';
                    }
                    vm.headTitle = vm.data.symbol + ' gene symbol report | HUGO Gene Nomenclature Committee';
                  })
                  .catch(function(error){
                    vm.spin = false;
                    $exceptionHandler(error);
                    $window.alert('Failed: ' + error);
                 });
    } catch(e) {
      $exceptionHandler(e);
    }
  });

  vm.getHCOP = function(hgncID){
    if(vm.hgncID !== hgncID){
      vm.spin = true;
      symbolReport.getHCOP(hgncID)
                  .then(function(data){
                    vm.hgncID = hgncID;
                    vm.spin = false;
                    vm.hcopData = data;
                    if (! vm.hcopData) {
                      throw 'No results found!';
                    }
                  })
                  .catch(function(error){
                    vm.spin = false;
                    $exceptionHandler(error);
                    $window.alert('Failed: ' + error);
                  });
    }
  };
}