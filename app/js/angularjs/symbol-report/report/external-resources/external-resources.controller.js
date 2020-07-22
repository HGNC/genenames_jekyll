export default class ExtResCtrl {
  constructor(HelpModal) {
    "ngInject";

    this._HelpModal = HelpModal;
    this.panelOpen = true;
    console.log("ExtResCtrl", "Constructor");
    // this.listOpen = {};
  }

  openHelp(config) {
    this._HelpModal.open(config);
  }

  togglePanel() {
    console.log("ExtResCtrl", "Toggle Panel");
    this.panelOpen = !this.panelOpen;
  }

  toggleList(variable) {
    console.log("ExtResCtrl", "Toggle List");
    this.listOpen[variable] = !this.listOpen[variable];
  }

  numKeys(object) {
    return Object.keys(object).length || 0;
  }
}
