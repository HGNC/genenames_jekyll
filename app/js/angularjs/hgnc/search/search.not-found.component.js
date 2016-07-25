angular.module('hgnc.search').component('notFound',{
  template: [
    '<p>',
      'We could not find your search term "<span class="orange">{{ $ctrl.query }}</span>"',
      'within our database. Maybe try using wildcards such as',
      '<span class="orange">{{ $ctrl.query }}*</span> or',
      '<span class="orange">*{{ $ctrl.query }}</span>.',
    '</p>',
    '<div ng-switch="$ctrl.searchType">',
      '<p ng-switch-when="all">',
        'You can search our site by a specific field as mentioned in the',
        '<a href="/help/search#Search_everything_fields">search help</a>',
        '(eg. <a href="/tools/search/#!/all?query=gene_symbol%3ABRAF">gene_symbol:BRAF</a>).',
      '</p>',
      '<p ng-switch-when="genes">',
        'You can search our site by a specific field mentioned in the',
        '<a href="/help/search#Symbol_search_fields">search help</a>',
        '(eg. <a href="/tools/search/#!/genes?query=symbol%3ABRAF">symbol:BRAF</a>).',
      '</p>',
      '<p ng-switch-when="families">',
        'You can search our site by a specific field mentioned in the',
        '<a href="/help/search#Gene_family_search_fields">search help</a>',
        '(eg. <a href="/tools/search/#!/family?query=gene_symbol%3ABRAF">gene_symbol:BRAF</a>).',
      '</p>',
      '<p ng-switch-when="site">',
        'You can search our site by a specific field as mentioned in the',
        '<a href="/help/search#Site_search_fields">search help</a>',
        '(eg. <a href="/tools/search/#!/site?query=page_content%3ABRAF">page_content:BRAF</a>).',
      '</p>',
    '</div>',
    '<p>',
      'View our search <a href="/help/search">help</a> page to find out more.',
    '</p>'
  ].join(' '),
  bindings: {
    searchType: '<',
    query: '<'
  }
});