/* globals ExtResPanelCtrl */
angular.module('hgnc.symbolReport').component('genePanel',{
  templateUrl: '/partial/symbol-report/report/gene-panel.html',
  bindings: {
    geneData: '<',
    defaultClosed: '@'
  },
  controller: ExtResPanelCtrl
});