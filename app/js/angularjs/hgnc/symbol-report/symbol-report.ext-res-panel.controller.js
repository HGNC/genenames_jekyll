angular.module('hgnc.symbolReport')
       .controller('ExtResPanelCtrl', ExtResPanelCtrl);
ExtResPanelCtrl.$inject = ['helpModal', '$log'];
function ExtResPanelCtrl(helpModal, $log){
  var ctrl = this;
  ctrl.openHelp = helpModal.open;
  ctrl.panelOpen = typeof ctrl.defaultClosed === 'undefined' ? true : false;
  ctrl.togglePanel = function(){
    ctrl.panelOpen = ! ctrl.panelOpen;
  };

  ctrl.toggleList = function(variable){
    if(typeof ctrl.listOpen === 'undefined'){
      ctrl.listOpen = {};
    }
    ctrl.listOpen[variable] = ! ctrl.listOpen[variable];
  };

  ctrl.numKeys = function(object){
    var num = Object.keys(object).length || 0;
    return num;
  };
}