angular.module('hgnc.search').component('filterControl',{
  template: [
    '<button class="btn btn-default"',
            'type="button"',
            'data-toggle="collapse"',
            'data-target="#collapseFilters"',
            'aria-expanded="false"',
            'aria-controls="collapseFilters">',
      '<i class="fa fa-filter"></i>',
      '<span>Filters</span>',
    '</button>',
  ].join(' ')
});