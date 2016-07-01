angular.module('hgnc.helpModal').controller('ModalInstanceCtrl', ModalInstanceCtrl);
ModalInstanceCtrl.$inject = ['$scope', '$sce', '$uibModalInstance', 'args'];
function ModalInstanceCtrl ($scope, $sce, $uibModalInstance, args){
  $scope.content = $sce.trustAsHtml(args.content[0].outerHTML);
  $scope.title = args.title;
  $scope.ok = function () {
    $uibModalInstance.close();
  };
  $scope.cancel = function () {
    $uibModalInstance.dismiss();
  };
}