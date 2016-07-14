/* globals angular */
angular.module('uib.modal').controller('UIBModalInstanceCtrl', UIBModalInstanceCtrl);
UIBModalInstanceCtrl.$inject = ['$scope', '$sce','$uibModalInstance', 'args'];
function UIBModalInstanceCtrl ($scope, $sce, $uibModalInstance, args){
  $scope.content = $sce.trustAsHtml(args.content);
  $scope.title = args.title;
  $scope.ok = function () {
    $uibModalInstance.close();
  };
  $scope.cancel = function () {
    $uibModalInstance.dismiss();
  };
}