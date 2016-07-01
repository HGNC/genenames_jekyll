/*global angular:false */

angular.module('hgnc.footer')
       .controller('FooterCtrl', FooterCtrl);

FooterCtrl.$inject = ['$scope', '$window', '$location'];

function FooterCtrl($scope, $window, $location){
  'use strict';
  var vm = this;
  vm.dataListIsCollapsed = true;
  vm.toolsListIsCollapsed = true;
  vm.aboutListIsCollapsed = true;
  vm.helpListIsCollapsed = true;
  vm.downloadsListIsCollapsed = true;
  vm.contactListIsCollapsed = true;
  vm.newsListIsCollapsed = true;
}