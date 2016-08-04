angular
  .module('hgnc.domainDraw')
  .factory('drawProtein', drawProtein);

drawProtein.$inject = ['$window', '$log'];

function drawProtein ($window, $log){
  
  if($window.pfam_doms){
    //Delete pfam_doms from window so it's not globally accessible.
    //  We can still get at it through _thirdParty however
    $window._thirdParty = $window._thirdParty || {};
    $window._thirdParty.pfam_doms = $window.pfam_doms;
    
    /*<IE8 doesn't do delete of window vars, make undefined if delete error*/
    try { delete $window.pfam_doms; } catch (e) {$window.pfam_doms = undefined;}
  }
  var pfam_doms = $window._thirdParty.pfam_doms;
  return pfam_doms;
}