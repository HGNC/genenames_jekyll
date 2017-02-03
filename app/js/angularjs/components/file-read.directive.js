function readFile($parse) {
  'ngInject';

  return {
    restrict: 'A',
    scope: false,
    link: function(scope, element, attrs) {

      const contModel = $parse(attrs.container);
      const contModelSetter = contModel.assign;

      const wipeQueryModel = $parse(attrs.wipe);
      const wipeQuerySetter = wipeQueryModel.assign;

      element.bind('change', function(onChangeEvent) {
        const reader = new FileReader();       
        reader.onload = function(onLoadEvent) {
          scope.$apply(function() {
            const queryStr = reader.result.replace(/^\s+|\s+$/gm,'');
            const queries = queryStr.replace( /,\s*|\r?\n+|\s+/g, ' ' ).split( ' ' );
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

export default readFile;