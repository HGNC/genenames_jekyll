import ExtResCtrl from "./../external-resources.controller";

const HomologPanel = {
  templateUrl:
    "symbol-report/report/external-resources/homolog-panel/homolog-panel.html",
  bindings: {
    symbol: "<",
    homologData: "<",
    defaultClosed: "@",
    listOpen: "<",
  },
  controller: ExtResCtrl,
};

export default HomologPanel;
