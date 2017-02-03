function config($routeProvider){
  'ngInject';

  $routeProvider.
    when('/', {
      templateUrl: 'search/all.html',
      controller: 'SearchCtrl',
      controllerAs: 'vm'
    }).
    when('/all', {
      templateUrl: 'search/all.html',
      controller: 'SearchCtrl',
      controllerAs: 'vm'
    }).
    when('/genes', {
      templateUrl: 'search/genes.html',
      controller: 'SearchCtrl',
      controllerAs: 'vm'
    }).
    when('/site', {
      templateUrl: 'search/site.html',
      controller: 'SearchCtrl',
      controllerAs: 'vm'
    }).
    when('/families', {
      templateUrl: 'search/families.html',
      controller: 'SearchCtrl',
      controllerAs: 'vm'
    });
}

export default config;