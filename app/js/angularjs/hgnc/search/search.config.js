/*global angular:false */

angular.module('hgnc.search')
       .config(config);
config.$inject = ['$interpolateProvider', '$locationProvider', '$routeProvider'];
        
function config($interpolateProvider, $locationProvider, $routeProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
  $routeProvider.
    when('/', {
      templateUrl: '/partial/search/all.html',
      controller: 'SearchCtrl',
      controllerAs: 'vm'
    }).
    when('/all', {
      templateUrl: '/partial/search/all.html',
      controller: 'SearchCtrl',
      controllerAs: 'vm'
    }).
    when('/genes', {
      templateUrl: '/partial/search/genes.html',
      controller: 'SearchCtrl',
      controllerAs: 'vm'
    }).
    when('/site', {
      templateUrl: '/partial/search/site.html',
      controller: 'SearchCtrl',
      controllerAs: 'vm'
    }).
    when('/families', {
      templateUrl: '/partial/search/families.html',
      controller: 'SearchCtrl',
      controllerAs: 'vm'
    });
    $locationProvider.hashPrefix('!');
}


