/*global angular:false */
angular.module('variableStore')
       .directive('vstore', vstore);

vstore.$inject = ['$log'];

function vstore($log) {
  return {
    restrict: 'A',
    link: function postLink(scope, element, attrs) {
      var splits = attrs.vstore.split('=');
      scope.$watch(splits[1], function (val) {
        scope.$eval(attrs.vstore);
      });
    }
  };
}