class ErrorCtrl {
  constructor($window, $stateParams, $state){
    'ngInject';
    

    this.$onInit = () => {
      const thisState = this.$transition$.to();
      this.error = thisState.data.error;
    }

    $window.document.title = 'Gene family index | HUGO Gene Nomenclature Committee';
    this.title = 'Gene family error'
  }
}

let Error = {
  templateUrl: 'genefamily/error/error.html',
  controller: ErrorCtrl,
  controllerAs: 'vm',
  bindings: { $transition$: '<' },
};

export default Error;