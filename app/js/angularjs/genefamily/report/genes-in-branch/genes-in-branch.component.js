class GenesInBranchCtrl {
  constructor(NgTableParams, $exceptionHandler, Genefamily, Modal){
    'ngInject';

    this._Modal = Modal;
    this.showTable = false;
    this._Genefamily = Genefamily;
    

    this.$onChanges = (changesObj) => {
      if(changesObj.family.currentValue){
        this._Genefamily.getGenesRecursively(changesObj.family.currentValue)
          .then((response) => {
            this.genesR = response.data;
            if (! this.genesR){
              if(response.status !== 204){
                $exceptionHandler('Unknown error. No status returned');
              } else {
                this.genesRMessage = 'Family recursive genes not found';
              }
            } else {
              this.tableParams = new NgTableParams({count: this.genesR.length}, {dataset: this.genesR, counts:[]});
            }
          })
          .catch((error) => {
            this.genesRError = error.statusText;
            $exceptionHandler(error);
          });

        this._Genefamily.getRecursiveLocusTypeStats(changesObj.family.currentValue)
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
      }
    };

  }

  toggleTable(){
    this.showTable = this.showTable ? false : true;
  }

  showStats(){
    this._Modal.open({
      title: 'Locus types within subset families',
      templUrl: 'components/modal/locus-type-stats-modal.html',
      stats: this.stats
    });
  }
}

const GenesInBranch = {
  templateUrl: 'genefamily/report/genes-in-branch/genes-in-branch.html',
  bindings: {
    family: '<',
    count: '<'
  },
  controller: GenesInBranchCtrl,
  controllerAs: 'ctrl'
}

export default GenesInBranch;