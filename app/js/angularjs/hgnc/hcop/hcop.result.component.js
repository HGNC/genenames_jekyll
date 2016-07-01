/* globals ResultCtrl */
angular.module('hgnc.hcop').component('hcopResult',{
  templateUrl: '/partial/hcop/result.html',
  bindings: {
    hcop: '<',
    resources: '<',
    reciprocalSearch: '&',
    page: '<'
  },
  controller: ResultCtrl,
  controllerAs: 'ctrl'
});