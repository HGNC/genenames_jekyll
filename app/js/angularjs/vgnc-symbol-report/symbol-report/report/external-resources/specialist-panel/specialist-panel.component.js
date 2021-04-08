import ExtResCtrl from './../../../../../symbol-report/symbol-report/report/external-resources/external-resources.controller';

const SpecialistPanel = {
  templateUrl: 
    "vgnc-symbol-report/symbol-report/report/external-resources/specialist-panel/specialist-panel.html",
  bindings: {
    symbol: "<",
    specialistData: "<",
    defaultClosed: "@"
  },
  controller: ExtResCtrl,
};

export default SpecialistPanel;