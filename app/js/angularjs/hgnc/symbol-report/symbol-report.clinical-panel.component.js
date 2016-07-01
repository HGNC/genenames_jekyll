/* globals ExtResPanelCtrl */
angular.module('hgnc.symbolReport')
       .component('clinicalPanel',{
  templateUrl: '/partial/symbol-report/report/clinical-panel.html',
  bindings: {
    clinicalData: '<',
    defaultClosed: '@',
    listOpen: '<'
  },
  controller: ExtResPanelCtrl
});