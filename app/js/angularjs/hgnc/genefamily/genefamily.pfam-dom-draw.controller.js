angular.module('hgnc.genefamily')
       .controller('DomCtrl', DomCtrl);
DomCtrl.$inject = ['$log', 'drawProtein'];
function DomCtrl($log, drawProtein){
  var ctrl = this;
  ctrl.panelOpen = true;
  ctrl.$onChanges = function (changesObj) {
    drawProtein(
      ctrl.gene,
      ctrl.uniprot,
      {
        spinnerColor: '#003366'
      });
  };
  

  ctrl.togglePanel = function(){
    ctrl.panelOpen = ctrl.panelOpen ? false : true;
  };
}