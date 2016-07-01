/* globals ExtResPanelCtrl */
angular.module('hgnc.symbolReport')
       .component('specialistPanel',{
  templateUrl: '/partial/symbol-report/report/specialist-panel.html',
  bindings: {
    specialistData: '<',
    defaultClosed: '@'
  },
  controller: ExtResPanelCtrl
});