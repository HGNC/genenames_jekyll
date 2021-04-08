import ExtResCtrl from './../../../../../symbol-report/symbol-report/report/external-resources/external-resources.controller';

const HomologPanel = {
  templateUrl:
    "vgnc-symbol-report/symbol-report/report/external-resources/homolog-panel/homolog-panel.html",
  bindings: {
    symbol: "<",
    homologData: "<",
    defaultClosed: "@",
    listOpen: "<"
  },
  controller: ExtResCtrl,
};

export default HomologPanel;