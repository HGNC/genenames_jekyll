/* globals DomCtrl */
angular.module('hgnc.genefamily')
       .component('domDraw',{
  templateUrl: '/partial/genefamily/report/pfam-dom-draw.html',
  bindings: {
    uniprot: '<',
    gene: '<',
    geneId: '<'
  },
  controller: DomCtrl,
  controllerAs: 'ctrl'
});