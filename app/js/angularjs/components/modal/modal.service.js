class ModalCtrl {
  constructor($uibModalInstance, args){
    'ngInject';

    for (let key of Object.keys(args)){
      this[key] = args[key];
    }

    this._$uibModalInstance = $uibModalInstance;

  }

  ok(){
    this._$uibModalInstance.close();
  }

  cancel(){
    this._$uibModalInstance.dismiss();
  }
}


export default class Modal {
  constructor($uibModal){
    'ngInject';

    this._$uibModal = $uibModal;
  }

  open(settings){
    const templUrl = settings.templUrl || 'components/modal/default-modal.html';
    const size = settings.size || '';

    let modalInstance = this._$uibModal.open({
      animation: false,
      templateUrl: templUrl,
      controller: ModalCtrl,
      controllerAs: 'modal',
      size: size,
      resolve: {
        args: settings
      }
    });
  }
}