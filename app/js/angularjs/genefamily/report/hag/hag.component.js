import GFMap from './../../../../hgnc/hgnc-gene-family-mapper/hgnc-gene-family-mapper';

class HAGCtrl {
  constructor(HelpModal){
    'ngInject';
    
    this._HelpModal = HelpModal;
    this.panelOpen = true;
    this.gfMap = undefined;

    this.$onChanges = HAGCtrl._gfMapFactory;

    this.$onChanges = (changesObj) => {
      this.gfMap = HAGCtrl._gfMapFactory(
        'family-hag',
        {
          titleColor: '#F1F4F7',
          minPaperX: '700'
        },
        this.family
      );
    };
  }

  static _gfMapFactory(tag, options, family){
    return new GFMap(tag, options, family);
  }

  openHelp(config){
    this._HelpModal.open(config);
  }

  togglePanel(){
    this.panelOpen = this.panelOpen ? false : true;
  }

}

const Hag = {
  templateUrl: 'genefamily/report/hag/hag.html',
  bindings: {
    family: '<'
  },
  controller: HAGCtrl,
  controllerAs: 'ctrl'
};

export default Hag;