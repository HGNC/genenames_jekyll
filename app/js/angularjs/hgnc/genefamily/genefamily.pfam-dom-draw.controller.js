angular.module('hgnc.genefamily')
       .controller('DomCtrl', DomCtrl);
DomCtrl.$inject = ['$log'];
function DomCtrl($log){
  var ctrl = this;
  ctrl.panelOpen = true;
  ctrl.$onChanges = function (changesObj) {
    $log.info(changesObj);
    pfam_doms(
      ctrl.gene,
      ctrl.uniprot,
      {
        spinnerColor: '#999'
      });
  };
  

  ctrl.togglePanel = function(){
    ctrl.panelOpen = ctrl.panelOpen ? false : true;
  };
}