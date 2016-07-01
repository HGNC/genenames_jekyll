angular.module('hgnc.symbolChecker')
       .directive('readFile', readFile);

readFile.$inject = ['$parse', '$log'];

function readFile($parse, $log) {
  return {
    restrict: 'A',
    scope: false,
    link: function(scope, element, attrs) {

      var contModel = $parse(attrs.container);
      var contModelSetter = contModel.assign;

      var wipeQueryModel = $parse(attrs.wipe);
      var wipeQuerySetter = wipeQueryModel.assign;

      element.bind('change', function(onChangeEvent) {
        var reader = new FileReader();       
        reader.onload = function(onLoadEvent) {
          scope.$apply(function() {
            var queryStr = reader.result.replace(/^\s+|\s+$/gm,'');
            var queries = queryStr.replace( /,\s*|\r?\n+|\s+/g, ' ' ).split( ' ' );
            wipeQuerySetter(scope, undefined);
            contModelSetter(scope, queries);
          });
        };
        if(element[0].files[0]){
          reader.readAsText(element[0].files[0]);
        } else {
          wipeQuerySetter(scope, undefined);
          contModelSetter(scope, []);
        }

      });
    }
  };
}