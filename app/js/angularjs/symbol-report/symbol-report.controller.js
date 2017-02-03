export default class SymbolReportCtrl {
  constructor($scope, $location, $window, $exceptionHandler, SymbolReport){
    'ngInject';

    this._SymbolReport = SymbolReport;
    this._$window = $window;

    this.headTitle = 'Gene symbol report | HUGO Gene Nomenclature Committee';
    this.data = false;
    this.spin = false;
    this.hgncID = 0;

    $scope.location = $location;
    $scope.$watch( 'location.url()', ( url ) => {
      try{    
        const param = SymbolReport.getParam();
        this.spin = true;
        SymbolReport.getReport(param)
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
                      $exceptionHandler(error);
                      $window.alert('Failed: ' + error);
                  });
      } catch(e) {
        $exceptionHandler(e);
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