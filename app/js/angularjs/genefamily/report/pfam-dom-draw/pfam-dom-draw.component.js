import PfamDomDraw from './../../../../hgnc/pfam-dom-draw';

class PfamDomDrawCtrl {
  constructor(){
    'ngInject';

    this.panelOpen = true;
    this.$onChanges = (changesObj) => {
      const pfamDomDraw = new PfamDomDraw(
        this.gene,
        this.uniprot,
        {
          spinnerColor: '#003366'
        }
      );
      pfamDomDraw.pfam_doms();
    };
  }

  togglePanel(){
    this.panelOpen = this.panelOpen ? false : true;
  }
}

const DomDraw = {
  templateUrl: 'genefamily/report/pfam-dom-draw/pfam-dom-draw.html',
  bindings: {
    uniprot: '<',
    gene: '<',
    geneId: '<'
  },
  controller: PfamDomDrawCtrl,
  controllerAs: 'ctrl'
};

export default DomDraw;