class ExtResPanelBodyCtrl {
  constructor() {
    "ngInject";

    // this.listOpen = {};

  }

  toggleList(variable) {
    this.listOpen[variable] = !this.listOpen[variable];
  }
}

const ExtResPanel = {
  templateUrl:
    "symbol-report/report/external-resources/external-resources-panel.html",
  bindings: {
    sections: "<",
    listOpen: "<",
  },
  controller: ExtResPanelBodyCtrl,
};
export default ExtResPanel;
