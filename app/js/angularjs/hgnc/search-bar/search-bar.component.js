/* globals SearchBarCtrl */
angular.module('hgnc.searchBar').component('searchBar', {
  controller: SearchBarCtrl,
  controllerAs: 'vm',
  template: [
    '<div class="input-group">',
      '<div class="input-group-btn styled-select">',
        '<select name="search_type"',
                'ng-options="option.name for option in vm.rowOptions track by option.value"',
                'ng-model="vm.selectedRowOption"',
                'ng-change="vm.updateRows(vm.selectedRowOption)">',
        '</select>',
      '</div>',
      '<input type="text"',
              'class="form-control"',
              'name="query"',
              'ng-model="vm.query"',
              'placeholder="Search symbols, keywords or IDs"',
              'ng-keypress="vm.keypressSearch($event, vm.selectedRowOption, vm.query)">',
      '<div class="input-group-btn search">',
        '<button class="btn btn-default"',
                 'name="submit"',
                 'ng-click="vm.search(vm.selectedRowOption, vm.query)">',
          '<span class="glyphicon glyphicon-search" aria-hidden="true"></span></button>',
      '</div>',
    '</div>'
  ].join(' ')
});