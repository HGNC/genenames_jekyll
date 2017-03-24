import GFMap from './../../../../hgnc/hgnc-gene-family-mapper/hgnc-gene-family-mapper';

class HAGCtrl {
  constructor(){
    'ngInject';

    this.panelOpen = true;
    this.gfMap = undefined;

    this.$onChanges = (changesObj) => {
      this.gfMap = HAGCtrl._gfMapFactory(
        'family-hag',
        {
          titleColor: '#F1F4F7',
          minPaperX: '700'
        },
        this.family
      );
      this.gfMap.draw();
    };
  }

  static _gfMapFactory(tag, options, family){
    return new GFMap(tag, options, family);
  }

  togglePanel(){
    this.panelOpen = this.panelOpen ? false : true;
  };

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