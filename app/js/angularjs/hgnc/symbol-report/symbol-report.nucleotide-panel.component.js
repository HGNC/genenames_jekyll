/* globals ExtResPanelCtrl */
angular.module('hgnc.symbolReport')
       .component('nucleotidePanel',{
  templateUrl: '/partial/symbol-report/report/nucleotide-panel.html',
  bindings: {
    nucleotideData: '<',
    defaultClosed: '@',
    listOpen: '<'
  },
  controller: ExtResPanelCtrl
});