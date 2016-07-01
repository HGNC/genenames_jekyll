angular.module('hgnc.html')
       .directive('externalToTab', externalToTab);
externalToTab.$inject = ['$timeout', '$log'];
function externalToTab($timeout, $log) {
  return {
    restrict: 'A',
    link: function(scope, element, attrs) {
      
      var external = function (){
        var href = attrs.href || attrs.ngHref;
        var isExternal = false;
        if(href.substr(0,4) === 'http'){
          isExternal = true;
        }
        
        if(isExternal) {
          element.attr('target', '_blank');
          var classes = attrs.class || '';
          element.attr('class', 'external '+classes);
        }
      };
      external();
      //$timeout(external);
    }
  };
}