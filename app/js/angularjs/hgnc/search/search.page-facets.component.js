/* jshint maxlen: 400 */
angular.module('hgnc.search').component('pageFacets',{
  template: [
    '<span class="settings-header">Page type</span>',
    '<ul class="list-unstyled page-type-facets">',
      '<li ng-repeat="facet in $ctrl.facets.category_set" ng-switch on="facet.name">',
        '<a ng-switch-when="Gene" href="/tools/search/#!/genes?query={{ $ctrl.query }}&rows={{ $ctrl.rows }}&start={{ $ctrl.start }}">',
          'Gene reports',
          '<span class="facet-count" style="float: right;">{{ facet.count }}</span>',
        '</a>',
        '<a ng-switch-when="Family" href="/tools/search/#!/families?query={{ $ctrl.query }}&rows={{ $ctrl.rows }}&start={{ $ctrl.start }}">',
          'Family reports',
          '<span class="facet-count" style="float: right;">{{ facet.count }}</span>',
        '</a>',
        '<a ng-switch-when="Site" href="/tools/search/#!/site?query={{ $ctrl.query }}&rows={{ $ctrl.rows }}&start={{ $ctrl.start }}">',
          'Other pages',
          '<span class="facet-count" style="float: right;">{{ facet.count }}</span>',
        '</a>',
      '</li>',
    '</ul>'
  ].join(' '),
  bindings: {
    facets: '<',
    start: '<',
    rows: '<',
    query: '<'
  },
});