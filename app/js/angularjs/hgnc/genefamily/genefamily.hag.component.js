/* globals HAGCtrl */
angular.module('hgnc.genefamily')
       .component('hagMap',{
  templateUrl: '/partial/genefamily/report/hag.html',
  bindings: {
    family: '<'
  },
  controller: HAGCtrl,
  controllerAs: 'ctrl'
});