/*global angular:false */
angular
  .module('hgnc.requestSymbol')
  .controller('RequestSymbolCtrl', RequestSymbolCtrl);
RequestSymbolCtrl.$inject = ['$scope', '$log', '$exceptionHandler', '$window', '$uibModal', 'requestSymbolService'];
function RequestSymbolCtrl($scope, $log, $exceptionHandler, $window, $uibModal, requestSymbolService){
  var vm = this;

  vm.pubStatus = 'unpublished';
  vm.species = 'Human';
  
  vm.send = function(){
    $scope.$broadcast('show-errors-check-validity');
    if ($scope.requestForm.$valid && $scope.gRecaptchaResponse) {

      requestSymbolService.submit({
        familyName:  vm.familyName,
        firstName:   vm.firstName,
        email:       vm.email,
        affiliation: vm.affiliation,
        pubStatus:   vm.pubStatus,
        pubInfo:     vm.pubInfo,
        symbol:      vm.symbol,
        geneName:    vm.geneName,
        species:     vm.species,
        chrm:        vm.chrm,
        alias:       vm.alias,
        extGeneID:   vm.extGeneID,
        seqAccID:    vm.seqAccID,
        dnaSeq:      vm.dnaSeq,
        protSeq:     vm.protSeq,
        comments:    vm.comments,
        gRecaptchaResponse: $scope.gRecaptchaResponse
      }).then(function(data){
        vm.data = data;
        if (! vm.data){
          vm.failModal('', 'Unknown error. No status returned');
        } else {
          vm.successModal();
          vm.resetForm();
        }
        
      }).catch(function(error){
        $exceptionHandler(error);
        vm.failModal('', error.statusText + ': ' + error.data);
      });
      $log.info('OK');
    } else {
      if(! $scope.gRecaptchaResponse){
        vm.captchaError = true;
        $log.info('gRecaptchaResponse: error');
      }
      else {
        $log.info('VALID: ' + $scope.requestForm.$valid);
        $log.info($scope.requestForm);
      }
    }
  };
  
  vm.resetForm = function(){ 
    $scope.$broadcast('show-errors-reset');
    $scope.noCaptchaCtrl.reset();
    vm.familyName = '';
    vm.firstName = '';
    vm.email = '';
    vm.affiliation = '';
    vm.pubStatus = 'unpublished';
    vm.pubInfo = '';
    vm.symbol = '';
    vm.geneName = '';
    vm.species = 'Human';
    vm.chrm = '';
    vm.alias = '';
    vm.extGeneID = '';
    vm.seqAccID = '';
    vm.dnaSeq = '';
    vm.protSeq = '';
    vm.comments = '';
    vm.captchaError = false;
  };

  vm.successModal = function (size) {
    var modalInstance = $uibModal.open({
      templateUrl: 'success-modal.html',
      controller: 'RequestSymbolModalCtrl',
      size: size,
      resolve: {
        email: function () {
          return vm.email;
        },
        error: function () {
          return '';
        },
      }
    });
  };

  vm.failModal = function (size, error) {
    var modalInstance = $uibModal.open({
      templateUrl: 'fail-modal.html',
      controller: 'RequestSymbolModalCtrl',
      size: size,
      resolve: {
        email: function () {
          return vm.email;
        },
        error: function () {
          return error;
        },
      }
    });
  };  
}