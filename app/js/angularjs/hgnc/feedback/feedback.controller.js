/*global angular:false */
angular
  .module('hgnc.feedback')
  .controller('FeedbackCtrl', FeedbackCtrl);
FeedbackCtrl.$inject = ['$scope', '$log', '$exceptionHandler', '$window', '$uibModal', 'feedbackService'];
function FeedbackCtrl($scope, $log, $exceptionHandler, $window, $uibModal, feedbackService){
  var vm = this;
  
  vm.send = function(){
    $scope.$broadcast('show-errors-check-validity');
    if ($scope.feedbackForm.$valid && $scope.gRecaptchaResponse) {

      feedbackService.submit({
        name:               vm.name,
        email:              vm.email,
        message:            vm.message,
        newsletter:         vm.newsletter,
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

    } else {
      if(! $scope.gRecaptchaResponse){
        vm.captchaError = true;
      }
    }
  };
  
  vm.resetForm = function(){ 
    $scope.$broadcast('show-errors-reset');
    $scope.noCaptchaCtrl.reset();
    vm.name       = '';
    vm.email      = '';
    vm.message    = '';
    vm.newsletter = false;
    vm.captchaError = false;
  };

  vm.successModal = function (size) {
    var modalInstance = $uibModal.open({
      templateUrl: 'success-modal.html',
      controller: 'FeedbackModalCtrl',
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
      controller: 'FeedbackModalCtrl',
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