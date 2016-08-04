/* jshint maxlen: 400 */
angular.module('hgnc.search').component('locusGroupFacets',{
  template: [
    '<span class="settings-header">Gene locus groups</span>',
    '<ul class="list-unstyled group-facets">',
      '<li ng-repeat="group in $ctrl.facets.locus_set">',
        '<a ng-class="{\'first-group\': $first}"',
           'href="/tools/search/#!/genes?query={{ $ctrl.query }}&filter=locus_group%3A%22{{ group.name }}%22&rows={{ $ctrl.rows }}&start={{ $ctrl.start }}">',
          '{{ group.name }}',
          '<span class="facet-count">{{ group.count }}</span>',
        '</a>',
        '<ul ng-if="group.types" class="list-unstyled type-facets">',
          '<li ng-repeat="type in group.types">',
            '<a href="/tools/search/#!/genes?query={{ $ctrl.query }}&filter=locus_type%3A%22{{ type.name }}%22&rows={{ $ctrl.rows }}&start={{ $ctrl.start }}">',
              '{{ type.name }}',
              '<span class="facet-count">{{ type.count }}</span>',
            '</a>',
          '</li>',
        '</ul>',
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