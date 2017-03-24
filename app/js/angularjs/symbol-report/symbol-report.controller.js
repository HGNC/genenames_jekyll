export default class SymbolReportCtrl {
  constructor($scope, $window, $exceptionHandler, SymbolReport){
    'ngInject';

    this._SymbolReport = SymbolReport;
    this._$window = $window;
    this._$exceptionHandler = $exceptionHandler;
    this._$scope = $scope

    this.headTitle = 'Gene symbol report | HUGO Gene Nomenclature Committee';
    this.data = undefined;
    this.spin = true;
    this.hgncID = 0;

    this._$scope.$on('$locationChangeSuccess', (event) => {
      this.data = undefined;
      try{
        const param = this._SymbolReport.getParam();
        this._SymbolReport.getReport(param)
          .then((data) => {
            this.spin = false;
            this.data = data;
            if (! this.data){
              throw 'No results found!';
            }
            this.headTitle = this.data.symbol + ' gene symbol report | HUGO Gene Nomenclature Committee';
          })
          .catch((error) => {
            this.spin = false;
            this._$exceptionHandler(error);
            this._$window.alert('Failed: ' + error);
          });
      } catch(e) {
        this._$exceptionHandler(e);
      }
    });
  }

  getHCOP(hgncID){
    if(this.hgncID !== hgncID){
      this.spin = true;
      this._SymbolReport.getHCOP(hgncID)
                       .then((data) => {
                         this.hgncID = hgncID;
                         this.spin = false;
                         this.hcopData = data;
                         if (! this.hcopData) {
                           throw 'No results found!';
                         }
                       })
                       .catch((error) => {
                         this.spin = false;
                         this._$window.alert('Failed: ' + error);
                       });
    }
  }
}