angular.module('hgnc.helpModal').service('helpModal', helpModal);
helpModal.$inject = ['$uibModal'];
function helpModal ($uibModal){
  this.open = function (settings) {
    var url = settings.event.currentTarget.href;
    var urlAry = url.split('#', 2);
    var n = angular.element('<div></div>');
    n.load(urlAry[0] + ' #'+urlAry[1], function( response, status, xhr ) {
      if ( status === 'error' ) {
        console.error('Sorry but there was an error');
      } else if(status === 'success') {
        var modalInstance = $uibModal.open({
          animation: false,
          templateUrl: 'myModalContent.html',
          controller: 'ModalInstanceCtrl',
          resolve: {
            args: {
              content: n,
              title: settings.title
            }
          }
        });
      }
    });
  };
}