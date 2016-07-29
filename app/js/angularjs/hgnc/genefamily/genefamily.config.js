/*global angular:false */

angular.module('hgnc.genefamily')
       .config(config);
config.$inject = ['$interpolateProvider', '$locationProvider', '$routeProvider'];
        
function config($interpolateProvider, $locationProvider, $routeProvider){
  $interpolateProvider.startSymbol('{[{').endSymbol('}]}');
  $routeProvider.
    when('/', {
      templateUrl: '/partial/genefamily/index.html',
      controller: 'GenefamilyIndexCtrl',
      controllerAs: 'vm'
    }).
    when('/set/:familyID', {
      templateUrl: '/partial/genefamily/report.html',
      controller: 'GenefamilyReportCtrl',
      controllerAs: 'vm'
    }).
    otherwise('/');
    $locationProvider.hashPrefix('!');
}