import RequestSymbolCtrl from './../request-symbol/request-symbol.controller';

class vgncRequestSymbolCtrl extends RequestSymbolCtrl{
  constructor($scope, $exceptionHandler, RequestSymbol, Modal){
    'ngInject';
    super();
    this._$scope = $scope;
    this._$exceptionHandler = $exceptionHandler;
    this._RequestSymbol = RequestSymbol;
    this._Modal = Modal;
    var temp = this._RequestSymbol.species();
    
    this.groupName = '';
    this.firstName = '';
    this.email = '';
    this.affiliation = '';
    this.pubStatus = 'unpublished';
    this.pubInfo = '';
    this.symbol = '';
    this.geneName = '';
    this.species = 'Chimpanzee';
    this.chrm = '';
    this.alias = '';
    this.extGeneID = '';
    this.seqAccID = '';
    this.dnaSeq = '';
    this.protSeq = '';
    this.comments = '';
    this.consent = false;
    this.captchaError = false;
  }
  
  $onInit(){ 
    this.setSpecies();
  }
  
  setSpecies() {
    const temp = this._RequestSymbol.species;
    this._RequestSymbol.species()
    .then((response) => {
      this.speciesList = response.data;
    });
  }
  
  successModal() {
    let content = `Your request has been forwarded to the VGNC and we will respond to you in due course using the email address ${this.email}.`;
    content = `${content} If you have anything extra to add please email vgnc@genenames.org.`
    this._Modal.open({
      title: 'Thank you for your gene symbol request',
      content: content
    }); 
  }
}

export default vgncRequestSymbolCtrl;