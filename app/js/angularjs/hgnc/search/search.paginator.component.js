/* globals SearchPaginatorCtrl */
angular.module('hgnc.search').component('searchPaginator', {
  templateUrl: '/partial/search/paginator.html',
  bindings: {
    pageData: '<'
  },
  controller: SearchPaginatorCtrl
});