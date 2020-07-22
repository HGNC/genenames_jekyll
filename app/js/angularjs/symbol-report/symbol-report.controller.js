export default class SymbolReportCtrl {
  constructor($scope, $window, $exceptionHandler, SymbolReport) {
    "ngInject";

    this._SymbolReport = SymbolReport;
    this._$window = $window;
    this._$exceptionHandler = $exceptionHandler;
    this._$scope = $scope;

    this.headTitle = "Gene symbol report | Veretbrate Gene Nomenclature Committee";
    this.data = undefined;
    this.spin = true;
    this.hcopComplete = false;
    this.hgncID = 0;
    this.errorMessage = undefined;
    this.listOpen = {};

    this._$scope.$on("$locationChangeSuccess", (event) => {
      this.data = undefined;
      try {
        const param = this._SymbolReport.getParam();
        this._SymbolReport
          .getReport(param)
          .then((data) => {
            this.spin = false;
            this.data = data;
            if (!this.data) {
              throw "No results found!";
            }
            this.headTitle =
              this.data.symbol +
              " gene symbol report | Vertebrate Gene Nomenclature Committee";
            this.metaDescription =
              "Vertebrate Gene Nomenclature Committee (VGNC) approved gene symbol report for " +
              this.data.symbol +
              " (" +
              this.data.name +
              ")";

            if (this.data.alias_symbols) {
              const aliasSymbols = [
                this.data.alias_symbols.slice(0, -1).join(", "),
                this.data.alias_symbols.slice(-1)[0],
              ].join(this.data.alias_symbols.length < 2 ? "" : " and ");
              this.metaDescription =
                this.metaDescription + " also known as " + aliasSymbols;
            }
          })
          .catch((error) => {
            this.spin = false;
            this._$exceptionHandler(error);
            this._$window.alert("Failed: " + error);
          });
      } catch (e) {
        this._$exceptionHandler(e);
      }
    });

    (function ($) {
      "use strict";

      $(document).on(
        "show.bs.tab",
        '.nav-tabs-responsive [data-toggle="tab"]',
        function (e) {
          var $target = $(e.target);
          var $tabs = $target.closest(".nav-tabs-responsive");
          var $current = $target.closest("li");
          var $parent = $current.closest("li.dropdown");
          $current = $parent.length > 0 ? $parent : $current;
          var $next = $current.next();
          var $prev = $current.prev();
          var updateDropdownMenu = function ($el, position) {
            $el
              .find(".dropdown-menu")
              .removeClass("pull-xs-left pull-xs-center pull-xs-right")
              .addClass("pull-xs-" + position);
          };

          $tabs.find(">li").removeClass("next prev");
          $prev.addClass("prev");
          $next.addClass("next");

          updateDropdownMenu($prev, "left");
          updateDropdownMenu($current, "center");
          updateDropdownMenu($next, "right");
        }
      );
    })(jQuery);
  }

  getHCOP(hgncID) {
    if (this.hgncID !== hgncID) {
      this.hcopComplete = false;
      this.spin = true;
      this.hcopData = undefined;
      this._SymbolReport
        .getHCOP(hgncID)
        .then((data) => {
          this.hgncID = hgncID;
          this.spin = false;
          this.hcopData = data;
          this.hcopComplete = true;
          if (!this.hcopData) {
            throw "No HCOP results were found.";
          }
        })
        .catch((error) => {
          this.spin = false;
          this.errorMessage = error;
          //this._$window.alert('Failed: ' + error);
        });
    }
  }
}
