/* globals GenesInBranchCtrl */
angular.module('hgnc.genefamily')
       .component('genesInBranch',{
  templateUrl: '/partial/genefamily/report/genes-in-branch.html',
  bindings: {
    family: '<',
    count: '<'
  },
  controller: GenesInBranchCtrl,
  controllerAs: 'ctrl'
});