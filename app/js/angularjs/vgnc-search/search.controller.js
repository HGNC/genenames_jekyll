export default class SearchCtrl {
  constructor($window, $scope, Search, Location) {
    "ngInject";
    console.log('asasas');
    this._$window = $window;
    this._Search = Search;
    this._Location = Location;
    this.spin = false;
    this.params = Location.search();
    console.log(this.params);
    console.log(this);
    $scope.$watch(
      () => (this.params = Location.search()),
      () => {
        this.params.rows = this.params.rows || "20";
        this.params.start = this.params.start || "0";
        console.log("ERE");
        this.getResult();
      }
    );
  }

  getResult() {
    this.spin = true;
    console.log("getResult");
    this._Search
      .getResults()
      .then((data) => {
        this.data = data;
        this.spin = false;
      })
      .catch((error) => {
        this.spin = false;
        this._$window.alert("Failed: " + error);
      });
  }

  updateRows(option) {
    this.spin = true;
    this._Search
      .getMoreResults(option)
      .then((data) => {
        this.spin = false;
        this.data = data;
        this._Location.changeURLParam("rows", option.id, false);
        var start =
          this.params.start - (this.params.start % parseInt(option.id));
        this.params.start = start.toString();
        this._Location.changeURLParam("start", this.params.start, false);
      })
      .catch((error) => {
        this.spin = false;
        this._$window.alert("Failed: " + error);
      });
  }
}