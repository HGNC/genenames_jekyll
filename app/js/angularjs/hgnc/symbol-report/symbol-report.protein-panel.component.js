/* globals ExtResPanelCtrl */
angular.module('hgnc.symbolReport')
       .component('proteinPanel',{
  templateUrl: '/partial/symbol-report/report/protein-panel.html',
  bindings: {
    proteinData: '<',
    defaultClosed: '@',
    listOpen: '<'
  },
  controller: ExtResPanelCtrl
});