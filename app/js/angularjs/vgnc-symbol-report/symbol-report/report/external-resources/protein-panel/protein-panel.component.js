import ExtResCtrl from "./../external-resources.controller";

const ProteinPanel = {
  templateUrl:
    "vgnc-symbol-report/symbol-report/report/external-resources/protein-panel/protein-panel.html",
  bindings: {
    symbol: "<",
    proteinData: "<",
    defaultClosed: "@",
    listOpen: "<",
  },
  controller: ExtResCtrl,
};

export default ProteinPanel;
