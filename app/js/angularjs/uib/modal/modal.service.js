angular.module('uib.modal').service('modal', modal);
modal.$inject = ['$uibModal'];
function modal ($uibModal){
  this.open = function (settings) {
    var modalInstance = $uibModal.open({
      animation: false,
      templateUrl: 'default-modal.html',
      template: [
        '<div class="modal-header">',
          '<h3 class="modal-title" ng-bind="title"></h3>',
        '</div>',
        '<div class="modal-body">',
          '<div><p ng-bind-html="content" class="content"></p></div>',
        '</div>',
        '<div class="modal-footer">',
          '<button class="btn btn-primary" type="button" ng-click="ok()">Close</button>',
        '</div>'
      ].join(' '),
      controller: 'UIBModalInstanceCtrl',
      resolve: {
        args: {
          content: settings.content,
          title: settings.title
        }
      }
    });
  };
}