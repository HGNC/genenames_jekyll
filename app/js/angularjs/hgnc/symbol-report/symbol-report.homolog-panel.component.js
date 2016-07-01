/* globals ExtResPanelCtrl */
angular.module('hgnc.symbolReport')
       .component('homologPanel',{
  templateUrl: '/partial/symbol-report/report/homolog-panel.html',
  bindings: {
    homologData: '<',
    defaultClosed: '@',
    listOpen: '<'
  },
  controller: ExtResPanelCtrl
});