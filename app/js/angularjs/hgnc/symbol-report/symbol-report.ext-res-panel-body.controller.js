angular.module('hgnc.symbolReport')
       .controller('ExtResPanelBodyCtrl', ExtResPanelBodyCtrl);
ExtResPanelBodyCtrl.$inject = ['$log'];
function ExtResPanelBodyCtrl($log){
  var ctrl = this;
  
  ctrl.toggleList = function(variable){
    if(typeof ctrl.listOpen === 'undefined'){
      ctrl.listOpen = {};
    }
    ctrl.listOpen[variable] = ! ctrl.listOpen[variable];
  };

}