angular.module('hgnc.search').component('searchResults',{
  templateUrl: '/partial/search/results.html',
  bindings: {
    documents: '<'
  }
});