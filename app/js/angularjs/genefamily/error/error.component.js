class GFErrorCtrl {
  constructor($window, $stateParams, $state){
    'ngInject';

    $window.document.title = 'Gene family index | HUGO Gene Nomenclature Committee';
    this.title = 'Gene family error';
  }
  
  $onInit(){
    if(this.$transition$){
      const thisState = this.$transition$.to();
      this.error = thisState.data.error;  
    }
  }
}

let GFError = {
  templateUrl: 'genefamily/error/error.html',
  bindings: { $transition$: '<' },
  controller: GFErrorCtrl,
  controllerAs: 'vm'
};

export default GFError;