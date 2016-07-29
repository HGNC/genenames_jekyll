angular.module('hgnc.genefamily')
       .controller('HAGCtrl', HAGCtrl);
HAGCtrl.$inject = ['$log'];
function HAGCtrl($log){
  var ctrl = this;
  ctrl.panelOpen = true;

  drawGFMap('family-hag', {
    titleColor: "#F1F4F7",
    minWidth: '700'
  }, ctrl.family);

  ctrl.togglePanel = function(){
    ctrl.panelOpen = ctrl.panelOpen ? false : true;
  };
}