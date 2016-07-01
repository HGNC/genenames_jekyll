/* globals ExtResPanelCtrl */
angular.module('hgnc.symbolReport')
       .component('otherResPanel',{
  templateUrl: '/partial/symbol-report/report/other-res-panel.html',
  bindings: {
    otherResData: '<',
    defaultClosed: '@'
  },
  controller: ExtResPanelCtrl
});