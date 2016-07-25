angular.module('hgnc.search').component('appliedFacets',{
  template: [
    '<span class="settings-header">Applied filters</span>',
    '<ul class="list-unstyled">',
      '<li>',
        '<a href="/tools/search/#!/all?query={{ $ctrl.query }}">',
          '{{$ctrl.searchTitle}}',
          '<span class="facet-count"><i class="fa fa-trash"></i></span>',
        '</a>',
      '</li>',
      '<li ng-repeat="filter in $ctrl.filters">',
        '<a href="/tools/search/#!/genes?query={{ $ctrl.query }}">',
          '{[{ filter.value }]}',
          '<span class="facet-count"><i class="fa fa-trash"></i></span>',
        '</a>',
      '</li>',
    '</ul>'
  ].join(' '),
  bindings: {
    filters: '<',
    query: '<',
    searchTitle: '<'
  },
});