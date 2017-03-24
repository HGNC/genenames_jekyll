class GenesInNodeCtrl {
  constructor(NgTableParams, $exceptionHandler, Genefamily, Modal){
    'ngInject';

    this._Modal = Modal;
    this._Genefamily = Genefamily;
    this.showTable = false;
    
    this.$onChanges = (changesObj) => {
      this.tableParams = new NgTableParams({count: this.genes.length}, {dataset: this.genes, counts:[]});
      this.showTable = true;

      this._Genefamily.getLocusTypeStats(this.family)
        .then((response) => {
          this.stats = response.data;
          if (! this.stats){
            if(response.status !== 204){
              $exceptionHandler('Unknown error. No status returned');
            } else {
              this.message = 'Family stats not found';
            }
          }
        })
        .catch((error) => {
          this.error = error.statusText;
          $exceptionHandler(error);
        });
    };
  }

  toggleTable(){
    this.showTable = this.showTable ? false : true;
  }

  showStats(){
    this._Modal.open({
      title: 'Locus types in the family',
      templUrl: 'components/modal/locus-type-stats-modal.html',
      stats: this.stats
    });
  }
}

const GenesInNode = {
  templateUrl: 'genefamily/report/genes-in-node/genes-in-node.html',
  bindings: {
    genes: '<',
    family: '<'
  },
  controller: GenesInNodeCtrl,
  controllerAs: 'ctrl'
};

export default GenesInNode;