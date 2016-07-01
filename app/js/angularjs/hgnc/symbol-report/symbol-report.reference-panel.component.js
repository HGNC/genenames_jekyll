/* globals ExtResPanelCtrl */
angular.module('hgnc.symbolReport')
       .component('referencePanel',{
  templateUrl: '/partial/symbol-report/report/reference-panel.html',
  bindings: {
    referenceData: '<',
    defaultClosed: '@'
  },
  controller: ExtResPanelCtrl
});