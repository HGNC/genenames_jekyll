angular.module('hgnc.genefamily')
       .controller('HAGCtrl', HAGCtrl);
HAGCtrl.$inject = ['$log', 'drawFamilyMap'];
function HAGCtrl($log, drawFamilyMap){
  var ctrl = this;
  ctrl.panelOpen = true;

  ctrl.$onChanges = function (changesObj) {
    drawFamilyMap('family-hag', {
      titleColor: '#F1F4F7',
      minWidth: '700'
    }, ctrl.family);
  };

  ctrl.togglePanel = function(){
    ctrl.panelOpen = ctrl.panelOpen ? false : true;
  };
}