export default class DownloadFilesCtrl {
  constructor ($scope, $window, DownloadFiles, $exceptionHandler){
    'ngInject';
    this._DownloadFiles = DownloadFiles;
    this._$window = $window;
    this._$exceptionHandler = $exceptionHandler;
    this._untouched = true;
    this.chr = 'all';
    this.updateStats();
  }

  _setChrDependentAttributes(chr){
    this.nonAltLociFile = `non_alt_loci_set_chr_${chr}`;
  	this.altLociFile = `alternative_loci_chr_${chr}`;
    if(/^\d+$|^[XY]{1}$/.test(chr)){
      this.statTitle = `for chromosome ${chr}`;
    } else if(/^MT$/.test(chr)) {
      this.statTitle = 'for the mitochodria';
    } else {
      this.statTitle = '';
      this.nonAltLociFile = 'non_alt_loci_set';
  	  this.altLociFile = 'alternative_loci_set';
    }
  }

  _setReferenceStats(chr){
    this._DownloadFiles.getReferenceStats(chr)
      .then((data) => {
        this.referenceStats = data;
        if (! this.referenceStats ||  ! this.referenceStats.total) {
          throw new Error('No results found!');
        }

        for ( let i = 0; i < this.referenceStats.groups.length; i++){
          const groupFile = this.referenceStats.groups[i].group.replace(/ /g, '_');
          if(chr === 'all'){
            this.referenceStats.groups[i].file = groupFile;
          } else {
            this.referenceStats.groups[i].file = `${groupFile}_chr_${chr}`;
          }
          for (let j = 0; j < this.referenceStats.groups[i].types.length; j++) {
            const typeFile = this.referenceStats.groups[i].types[j].type.replace(/,? /g, '_');
            if(chr === 'all'){
              this.referenceStats.groups[i].types[j].file = typeFile;
            } else{
              this.referenceStats.groups[i].types[j].file = `${typeFile}_chr_${chr}`;
            }
          }
        }
      })
      .catch((error) => {
        this._$window.alert(`${error.name}: ${error.message}`);
        throw error;
      });
  }

  _setAltLociStats(chr){
    this._DownloadFiles.getAltLociStats(chr)
      .then((data) => {
        this.altLociStats = data;
        if (! this.altLociStats || this.altLociStats.total === 0) {
          throw new Error('No results found!');
        }
        for ( let i = 0; i < this.altLociStats.groups.length; i++){
          const groupFile = this.altLociStats.groups[i].group.replace(/ /g, '_');
          if(chr === 'all'){
            this.altLociStats.groups[i].file = `${groupFile}_alt_loci`;
          } else {
            this.altLociStats.groups[i].file = `${groupFile}_alt_loci_chr_${chr}`;
          }
          for (let j = 0; j < this.altLociStats.groups[i].types.length; j++) {
            const typeFile = this.altLociStats.groups[i].types[j].type.replace(/,? /g, '_');
            if(chr === 'all'){
              this.altLociStats.groups[i].types[j].file = `${typeFile}_alt_loci`;
            } else{
              this.altLociStats.groups[i].types[j].file = `${typeFile}_alt_loci_chr_${chr}`;
            }
          }
        }
      })
      .catch((error) => {
        this._$window.alert(`${error.name}: ${error.message}`);
        throw error;
      });
  }

  updateStats(){
    this._untouched = false;
    this._setChrDependentAttributes(this.chr);
    this._setReferenceStats(this.chr);
    this._setAltLociStats(this.chr);
  }
}