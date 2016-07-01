/* globals ExtResPanelBodyCtrl */
angular.module('hgnc.symbolReport')
       .component('extResPanelBody',{
  templateUrl: '/partial/symbol-report/report/ext-res-panel-body.html',
  bindings: {
    sections: '<',
    listOpen: '<'
  },
  controller: ExtResPanelBodyCtrl
});