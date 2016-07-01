/*global angular:false */
angular
  .module('hgnc.requestSymbol')
  .controller('RequestSymbolModalCtrl', RequestSymbolModalCtrl);
RequestSymbolModalCtrl.$inject = ['$scope', '$uibModalInstance', 'email', 'error'];
function RequestSymbolModalCtrl($scope, $uibModalInstance, email, error){
  $scope.email = email;
  $scope.error = error;

  $scope.ok = function () {
    $uibModalInstance.close();
  };

  $scope.cancel = function () {
    $uibModalInstance.dismiss('cancel');
  };
}