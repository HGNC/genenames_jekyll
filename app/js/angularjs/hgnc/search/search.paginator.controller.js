/*jshint camelcase: false */
angular.module('hgnc.search').controller('SearchPaginatorCtrl', SearchPaginatorCtrl);
SearchPaginatorCtrl.$inject = ['$window'];
function SearchPaginatorCtrl($window){
  var ctrl = this;
  ctrl.skipToPage = function(e){
    var code = (e.keyCode ? e.keyCode : e.which);
      if (code === 13) {
        if (ctrl.pageData.page === 0) {
          window.alert('You must provide a number between 1 and '+ ctrl.pageData.total_pages);
          return;
        }
        if (isNaN(ctrl.pageData.page)) {
          window.alert('You must provide a number between 1 and '+ctrl.pageData.total_pages);
          return;
        }
        if (ctrl.pageData.page <= 0) {
          window.alert('You must provide a number between 1 and '+ctrl.pageData.total_pages);
          return;
        }

        if (ctrl.pageData.page > ctrl.pageData.total_pages) {
          window.alert('You must provide a number between 1 and '+ctrl.pageData.total_pages);
          return;
        }

        var start = ( ctrl.pageData.page - 1) * ctrl.pageData.rows;
        var url = ctrl.pageData.url + '?query=' + ctrl.pageData.query + '&start='+start+'&rows='+ctrl.pageData.rows;
        if(ctrl.pageData.filter){
          url = url + '&filter=' + ctrl.pageData.filter;
        }
        window.location.href = url;
      }
  };
}