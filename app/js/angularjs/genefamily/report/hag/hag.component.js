import GFMap from './../../../../hgnc/hgnc-gene-family-mapper';

class HAGCtrl {
  constructor(){
    'ngInject';

    this.panelOpen = true;

    this.$onChanges = (changesObj) => {
      const gfMap = new GFMap(
        'family-hag',
        {
          titleColor: '#F1F4F7',
          minPaperX: '700'
        },
        this.family
      );
      gfMap.draw();
    };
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