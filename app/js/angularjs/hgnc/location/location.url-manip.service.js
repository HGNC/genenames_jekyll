angular.module('hgnc.location')
       .service('urlManip', urlManip);
urlManip.$inject = ['$location', '$rootScope', '$route'];
function urlManip ($location, $rootScope, $route){
  this.changeURLParam = function (param, val, reload) {
    var original = $location.search;
    if (reload === false) {
        var lastRoute = $route.current;
        var un = $rootScope.$on('$locationChangeSuccess', function () {
            $route.current = lastRoute;
            un();
        });
    }
    return original.apply($location, [param, val]);
  };
}