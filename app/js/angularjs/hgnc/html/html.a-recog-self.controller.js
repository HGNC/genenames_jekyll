angular.module('hgnc.html')
       .controller('ARecogSelfCtrl', ARecogSelfCtrl);
ARecogSelfCtrl.$inject = ['$location', '$log'];
function ARecogSelfCtrl($location, $log){
  var ctrl = this;
  var thisURL = $location.absUrl();
  ctrl.$onChanges = function(changesObj){
    ctrl.external = false;
    ctrl.self = false;

    var fullHref = ctrl.href;

    if(fullHref && fullHref.substr(0,4) !== 'http'){
      var host = $location.host();
      var port = '';
      if($location.port() !== 80){
        port = ':'+$location.port();
      }
      fullHref = $location.protocol() + '://' + host + port + ctrl.href;
    } else {
      ctrl.external = true;
    }

    if(fullHref === thisURL){
      ctrl.self = true;
    }
  };
}