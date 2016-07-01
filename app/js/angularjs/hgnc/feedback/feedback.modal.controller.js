/*global angular:false */
angular
  .module('hgnc.feedback')
  .controller('FeedbackModalCtrl', FeedbackModalCtrl);
FeedbackModalCtrl.$inject = ['$scope', '$uibModalInstance', 'email', 'error'];
function FeedbackModalCtrl($scope, $uibModalInstance, email, error){
  $scope.email = email;
  $scope.error = error;

  $scope.ok = function () {
    $uibModalInstance.close();
  };

  $scope.cancel = function () {
    $uibModalInstance.dismiss('cancel');
  };
}