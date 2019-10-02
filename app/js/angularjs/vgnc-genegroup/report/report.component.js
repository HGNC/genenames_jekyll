class ReportCtrl {
  constructor($window, $exceptionHandler, HelpModal){
    'ngInject';

    this._$window = $window;
    this._$exceptionHandler = $exceptionHandler;
    this._HelpModal = HelpModal;
    this.$onInit = () => this.setGroup();
  }

  openHelp(config){
    this._HelpModal.open(config);
  }

  setGroup(){
    if(this.response){
      this.group = this.response.data;
      if(this.group.subGroups){
        this.subHalf = Math.ceil(this.group.subGroups.length / 2);
      }
      if (! this.group.groupID){
        if(this.response.status !== 204){
          this._$exceptionHandler(`Unknown error. status = ${this.response.status}`);
        } else {
          this.groupMessage = 'Group not found';
        }
      } else {
        this._$window.document.title = this.group.groupName + ' | Vertebrate Gene Nomenclature Committee';
      }
    } else {
      this._$exceptionHandler('No response provided');
    }

  }
}

let Report = {
  templateUrl: 'vgnc-genegroup/report/report.html',
  controller: ReportCtrl,
  controllerAs: 'vm',
  bindings: {
    response: '<'
  }
};

export default Report;