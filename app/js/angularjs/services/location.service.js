import angular from 'angular';

export default class Location {
  
  constructor($location, $rootScope, $route){
    'ngInject';

    this._$location = $location;
    this._$rootScope = $rootScope;
    this._$route = $route;
  }

  search(){
    return this._$location.search();
  }

  changeURLParam(param, val, reload) {
    var original = this._$location.search;
    if (reload === false) {
        var lastRoute = this._$route.current;
        var un = this._$rootScope.$on('$locationChangeSuccess', () => {
          this._$route.current = lastRoute;
          un();
        });
    }
    return original.apply(this._$location, [param, val]);
  }
}