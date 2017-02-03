import jQuery from 'jquery';

class HelpModalCtrl {
  constructor($sce, $uibModalInstance, args){
    'ngInject';

    this.content = $sce.trustAsHtml(args.content[0].outerHTML);
    this.title   = args.title;
    this._$uibModalInstance = $uibModalInstance;

  }

  ok(){
    this._$uibModalInstance.close();
  }

  cancel(){
    this._$uibModalInstance.dismiss();
  }
}

export default class HelpModal {
  constructor($uibModal, $exceptionHandler){
    'ngInject';

    this._$uibModal = $uibModal;
    this._$exceptionHandler = $exceptionHandler;
  }

  open(settings){
    const url = settings.event.currentTarget.href;
    const urlAry = url.split('#', 2);
    const n = jQuery('<div></div>');
    console.log(n);
    const myURL = `${urlAry[0]} #${urlAry[1]}`;
    n.load(myURL, ( response, status, xhr ) => {
      if ( status === 'error' ) {
        this._$exceptionHandler('Sorry but there was an error');
      } else if(status === 'success') {
        let modalInstance = this._$uibModal.open({
          animation: false,
          templateUrl: 'components/help-modal/help-modal.html',
          controller: HelpModalCtrl,
          controllerAs: 'helpModal',
          resolve: {
            args: {
              content: n,
              title: settings.title
            }
          }
        });
      }
    });
  }
}