class ReportCtrl {
  constructor($window, $exceptionHandler, HelpModal){
    'ngInject';

    this._$window = $window;
    this._$exceptionHandler = $exceptionHandler;
    this._HelpModal = HelpModal;
    this.$onInit = () => this.setFamily();
  }

  openHelp(config){
    this._HelpModal.open(config);
  }

  setFamily(){
    if(this.response){
      this.family = this.response.data;
      if(this.family.subFamilies){
        this.subHalf = Math.ceil(this.family.subFamilies.length / 2);
      }
      if (! this.family.familyID){
        if(this.response.status !== 204){
          this._$exceptionHandler(`Unknown error. status = ${this.response.status}`);
        } else {
          this.familyMessage = 'Family not found';
        }
      } else {
        this._$window.document.title = this.family.familyName + ' | HUGO Gene Nomenclature Committee';
      }
    } else {
      this._$exceptionHandler('No response provided');
    }

  }
}

let Report = {
  templateUrl: 'genefamily/report/report.html',
  controller: ReportCtrl,
  controllerAs: 'vm',
  bindings: {
    response: '<'
  }
};

export default Report;