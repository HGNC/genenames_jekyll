angular
  .module('hgnc.pubmedalizer')
  .controller('PubmedalizerCtrl', PubmedalizerCtrl);

PubmedalizerCtrl.$inject= ['europePMC', '$log'];

function PubmedalizerCtrl(europePMC, $log){
  var ctrl = this;
  ctrl.toggleView = toggleView;
  ctrl.spinnerContainerStyle = {
      position: 'relative',
      margin: 'auto',
      width: '100%',
      height: '150px'
  };
  ctrl.loading = true;

  ctrl.$onChanges = function (changesObj) {
    ctrl.loading = true;
    getReferences();
  };

  

  function getReferences(){
    europePMC
      .getReference(ctrl.pubmedIds)
      .then(function(data) {
        ctrl.data = data;
        for(var i=0; i<ctrl.data.length; i++){
          ctrl.data[i].showLess = true;
        }
        ctrl.loading = false;
      });  
  }

  function toggleView(refObj){
    refObj.showLess = ! refObj.showLess;
  }
}