angular.module('hgnc.html').filter('toTrustedHTML', toTrustedHTML);
toTrustedHTML.$inject = ['$sce'];
function toTrustedHTML($sce){
  return function(text) {
    return $sce.trustAsHtml(text);
  };
}