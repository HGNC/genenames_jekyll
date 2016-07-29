/* globals GenesInNodeCtrl */
angular.module('hgnc.genefamily')
       .component('genesInNode',{
  templateUrl: '/partial/genefamily/report/genes-in-node.html',
  bindings: {
    genes: '<',
    family: '<'
  },
  controller: GenesInNodeCtrl,
  controllerAs: 'ctrl'
});