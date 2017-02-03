class ReportCtrl {
  constructor($window, $exceptionHandler, HelpModal){
    'ngInject';

    this._$window = $window;
    this._$exceptionHandler = $exceptionHandler;
    this._HelpModal = HelpModal;
    this.family();
  }

  openHelp(config){
    this._HelpModal.open(config);
  }

  family(){
    if(this.response){
      this.family = this.response.data;
      if(this.family.subFamilies){
        this.subHalf = Math.ceil(this.family.subFamilies.length / 2);
      }
      if (! this.family.familyID){
        if(this.response.status !== 204){
          this._$exceptionHandler('Unknown error. No status returned');
        } else {
          this.familyMessage = 'Family not found';
        }
      } else {
        this._$window.document.title = this.family.familyName + ' | HUGO Gene Nomenclature Committee';
      }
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