class SearchBarCtrl {
  constructor($scope, $window, $location){
    'ngInject';
    
    this._$scope = $scope;
    this._$window = $window;
    
    if($location.search().query){
      this.query = $location.search().query;
    } else {
      this.query = '';
    }

    this.rowOptions = [
      {value: 'all',      name: 'Search all'},
      {value: 'genes',    name: 'Gene reports'},
      {value: 'families', name: 'Family reports'},
      {value: 'site',     name: 'Other pages'}
    ];
    this.selectedRowOption = {value: 'all', name: 'Search all'};
    
    $scope.$watch( () => $location.absUrl(), ( url ) => {
      var patt = /\/tools\/search/;
      if(patt.test(url)){
        switch($location.path()){
          case '/':
            this.selectedRowOption = {value: 'all', name: 'Search all'};
            break;
          case '/all':
            this.selectedRowOption = {value: 'all', name: 'Search all'};
            break;
          case '/genes':
            this.selectedRowOption = {value: 'genes', name: 'Gene reports'};
            break;
          case '/families':
            this.selectedRowOption = {value: 'families', name: 'Family reports'};
            break;
          case '/site':
            this.selectedRowOption = {value: 'site', name: 'Other pages'};
            break;
        }
      }
    });
  }

  search(option, query) {
    console.log(option);
    console.log(query);
    switch(option.value){
      case 'all':
        console.log('I am setting this._$window.location.href to /tools/search/#!/all?query='+query);
        this._$window.location.href = '/tools/search/#!/all?query='+query;
        break;
      case 'genes':
        this._$window.location.href = '/tools/search/#!/genes?query='+query;
        break;
      case 'families':
        this._$window.location.href = '/tools/search/#!/families?query='+query;
        break;
      case 'site':
        this._$window.location.href = '/tools/search/#!/site?query='+query;
        break;
    }
    return;
  }

  keypressSearch(keyEvent, option, query) {
    if (keyEvent.which === 13){
      this.search(option, query);
    }
  }
}

let SearchBar = {
  controller: SearchBarCtrl,
  controllerAs: 'vm',
  templateUrl: 'components/search-bar/search-bar.html'
};

export default SearchBar;