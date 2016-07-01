/* globals HGNCDataPanelCtrl */
angular.module('hgnc.symbolReport').component('hgncDataPanel',{
  templateUrl: '/partial/symbol-report/report/hgnc-data-panel.html',
  bindings: {
    hgncData: '<'
  },
  controller: HGNCDataPanelCtrl,
  controllerAs: 'ctrl',
});