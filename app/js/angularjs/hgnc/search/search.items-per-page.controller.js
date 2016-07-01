angular.module('hgnc.search')
       .controller('SearchItemsPerPageCtrl', SearchItemsPerPageCtrl);
SearchItemsPerPageCtrl.$inject = ['$location', '$window', '$log'];
function SearchItemsPerPageCtrl($location, $window, $log){
  var ctrl = this;
  ctrl.rowOptions = [
    {id: 10,  name: '10 items per page'},
    {id: 20,  name: '20 items per page'},
    {id: 50,  name: '50 items per page'},
    {id: 100, name: '100 items per page'},
    {id: 200, name: '200 items per page'}
  ];

  var rows = $location.search().rows;
  if(rows){
    ctrl.selectedRowOption = {id: parseInt(rows), name: rows + ' items per page'};
  } else {
    ctrl.selectedRowOption = {id: 10, name: '10 items per page'};
  }

  ctrl.update = function(option){
    ctrl.onUpdate({option: option});
  };
}