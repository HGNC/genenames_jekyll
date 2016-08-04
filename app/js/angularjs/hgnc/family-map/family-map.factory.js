angular
  .module('hgnc.familyMap')
  .factory('drawFamilyMap', drawFamilyMap);

drawFamilyMap.$inject = ['$window'];

function drawFamilyMap ($window){
  if($window.drawGFMap){
    //Delete drawGFMap from window so it's not globally accessible.
    //  We can still get at it through _thirdParty however
    $window._thirdParty = $window._thirdParty || {};
    $window._thirdParty.drawGFMap = $window.drawGFMap;
    
    /*<IE8 doesn't do delete of window vars, make undefined if delete error*/
    try { delete $window.drawGFMap; } catch (e) {$window.drawGFMap = undefined;}
  }
  var drawGFMap = $window._thirdParty.drawGFMap;
  return drawGFMap;
}