export default class DownloadCtrl {
  constructor(
    $queueFactory,
    SearchFileSaver,
    Search,
    $sce,
    $exceptionHandler,
    Modernizr
  ) {
    "ngInject";
    this._Search = Search;
    this._SearchFileSaver = SearchFileSaver;
    this._$exceptionHandler = $exceptionHandler;
    this._$sce = $sce;
    this.txtQueue = $queueFactory(6, true);
    this.data = {};
    this.active = false;
    this.complete = { isComplete: false };
    this.browser = {
      supportsProgress: Modernizr.progressbar
    };
  }

  toTxt() {
    const ctrl = this;
    ctrl.active = true;
    let params = {
      query: ctrl.query,
      filters: ctrl.filters
    };
    
    let pages = parseInt(ctrl.numResults, 10) / 100; 
    if(parseInt(ctrl.numResults, 10) % 100 === 0) {
      pages = pages - 1;
    }
    for (let index = 0; index <= Math.floor(pages)*100; index += 100) {
      ctrl.data[index] = {data: undefined};
    }
    
    for (let index = 0; index <= Math.floor(pages)*100; index += 100) {
      this.complete.isComplete = false;
      ctrl.txtQueue.enqueue(
        function(params){
          let thisDataSet = this.data;
          let thisComplete = this.complete;
          let active = this.active;
          let url = `/cgi-bin/search/search?query=${params.query}&rows=100&start=${index}`;
          params.filters.forEach(element => {
            url = `${url}&filter=${element}`;
          });
          
          return ctrl._Search
            .getResults(url)
            .then(response => {
              thisDataSet[index] = {data: response.documents};
              const isItSafe = Object.values(thisDataSet).every(value => {
                thisComplete.isComplete =
                  typeof value.data !== "undefined" ? true : false;
                return thisComplete.isComplete;
              });
              console.log('Is it safe?', isItSafe);
              if(isItSafe){
                ctrl.active = false;
                console.log(thisDataSet);
                ctrl._SearchFileSaver.toText('Hello World');
              }
            })
            .catch(error => {
              const err = ctrl._$sce.trustAsHtml(error.data);
              thisDataSet[index].data = { error: err };
            });
        },
        {
          data: ctrl.data,
          complete: ctrl.complete
        },
        [params]
      );
    }
  }
}