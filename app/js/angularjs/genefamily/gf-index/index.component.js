class IndexCtrl {
  //Genefamily, 
  constructor($window, $exceptionHandler, NgTableParams){
    'ngInject';

    this._$exceptionHandler = $exceptionHandler;
    this._NgTableParams = NgTableParams;
    this.message = undefined;
    $window.document.title = 'Gene family index | HUGO Gene Nomenclature Committee';
    this.$onInit = () => this.createTable();
  }

  createTable(){
    if(this.response){
      if (this.response.status === 200){
        const data = this.response.data;
        this.tableParams = new this._NgTableParams({count: 25}, {dataset: data});
      } else if(this.response.status === 204) {
        this.message = 'No families found';
      } else {
        this._$exceptionHandler(`Unknown error: ${this.response.status}`);
      }
    } else {
      this._$exceptionHandler('Problem');
    }
  }
}

let Index = {
  templateUrl: 'genefamily/gf-index/index.html',
  controller: IndexCtrl,
  controllerAs: 'vm',
  bindings: {
    response: '<'
  }
};

export default Index;