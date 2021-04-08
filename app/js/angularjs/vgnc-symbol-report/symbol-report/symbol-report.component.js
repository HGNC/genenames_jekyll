import SReportCtrl from './symbol-report.controller';

let SymbolReport = {
  templateUrl: 'vgnc-symbol-report/symbol-report/vgnc-symbol-report.html',
  controller: SReportCtrl,
  controllerAs: 'vm',
  bindings: {
    response: '<'
  }
};

export default SymbolReport;