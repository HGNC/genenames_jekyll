class SearchBarCtrl {
  constructor($scope, $window, $location){
    'ngInject';
    
    this._$scope = $scope;
    this._$window = $window;

    if($location.search().query){
      this.query = $location.search().query;
      this.previousQuery = $location.search().query;
    } else {
      this.query = '';
      this.previousQuery = undefined;
    }
    // this.previousType = this.selectedRowOption.value;


    $(function () {
      $.widget("custom.catcomplete", $.ui.autocomplete, {
        _create: function () {
          this._super();
          this.widget().menu(
            "option",
            "items",
            "> :not(.ui-autocomplete-category)"
          );
        },
        _renderItem: function (ul, item) {
          return $("<li>")
            .append($("<div>").append($("<a>").html(item.label)))
            .appendTo(ul);
        },
        _renderItemData: function (ul, item) {
          const openBold = /<b>/gi;
          const closeBold = /<\/b>/gi;
          let value = item.value.replace(openBold, "");
          value = value.replace(closeBold, "");
          item.value = value;
          return this._renderItem(ul, item).data("ui-autocomplete-item", item);
        },
        _renderMenu: function (ul, items) {
          var that = this,
            currentCategory = "";
          $.each(items, function (index, item) {
            var li;
            if (item.category != currentCategory) {
              ul.append(
                "<li class='ui-autocomplete-category'>" + item.category + "</li>"
              );
              currentCategory = item.category;
            }
            li = that._renderItemData(ul, item);
            if (item.category) {
              li.attr("aria-label", item.category + " : " + item.label);
            }
          });
        },
      });
    
      $("#q").catcomplete({
        delay: 0,
        source: function (req, res) {
          $.ajax({
            dataType: "json",
            url: "/cgi-bin/search/suggest",
            traditional: true,
            data: {
              "query": req.term
            },
            success: function (data) {
              const list = new Array();
    
              let numFound = data.suggest.symbolSuggester[req.term].numFound;
              let count = 1;
              while (data.suggest.symbolSuggester[req.term].suggestions.length) {
                const element = data.suggest.symbolSuggester[
                  req.term
                ].suggestions.shift();
                list.push({
                  label: element.term,
                  category: `<a href="/tools/search/#!/?query=gene_symbol_edge_ngrams:${req.term}"><b>Gene symbol</b> suggestions (${numFound})</a>`,
                  payload: `/data/gene-symbol-report/#!/hgnc_id/${element.payload}`,
                });
                if (count === 5) {
                  break;
                }
                count++;
              }
              
              numFound = data.suggest.prevSymbolSuggester[req.term].numFound;
              count = 1;
              while (data.suggest.prevSymbolSuggester[req.term].suggestions.length) {
                const element = data.suggest.prevSymbolSuggester[
                  req.term
                ].suggestions.shift();
                list.push({
                  label: element.term,
                  category: `<a href="/tools/search/#!/?query=prev_gene_symbol_edge_ngrams:${req.term}"><b>Previous symbol</b> suggestions (${numFound})</a>`,
                  payload: `/data/gene-symbol-report/#!/hgnc_id/${element.payload}`,
                });
                if (count === 5) {
                  break;
                }
                count++;
              }

              numFound = data.suggest.aliasSymbolSuggester[req.term].numFound;
              count = 1;
              while (data.suggest.aliasSymbolSuggester[req.term].suggestions.length) {
                const element = data.suggest.aliasSymbolSuggester[
                  req.term
                ].suggestions.shift();
                list.push({
                  label: element.term,
                  category: `<a href="/tools/search/#!/?query=alias_gene_symbol_edge_ngrams:${req.term}"><b>Alias symbol</b> suggestions (${numFound})</a>`,
                  payload: `/data/gene-symbol-report/#!/hgnc_id/${element.payload}`,
                });
                if (count === 5) {
                  break;
                }
                count++;
              }
    
              count = 1;
              numFound = data.suggest.nameBlendSuggester[req.term].numFound;
              data.suggest.nameBlendSuggester[req.term].suggestions.sort((a, b) => {
                return b.weight - a.weight || a.term.length - b.term.length;
              });
              while (data.suggest.nameBlendSuggester[req.term].suggestions.length) {
                const element = data.suggest.nameBlendSuggester[
                  req.term
                ].suggestions.shift();
                list.push({
                  label: element.term,
                  category: `<a href="/tools/search/#!/?query=gene_name_suggest:${req.term}*"><b>Gene name</b>  suggestions (${numFound})</a>`,
                  payload: `/data/gene-symbol-report/#!/hgnc_id/${element.payload}`,
                });
                if (count === 5) {
                  break;
                }
                count++;
              }
    
              count = 1;
              numFound = data.suggest.groupNameBlendSuggester[req.term].numFound;
              data.suggest.groupNameBlendSuggester[req.term].suggestions.sort(
                (a, b) => {
                  return b.weight - a.weight || a.term.length - b.term.length;
                }
              );
              while (
                data.suggest.groupNameBlendSuggester[req.term].suggestions.length
              ) {
                const element = data.suggest.groupNameBlendSuggester[
                  req.term
                ].suggestions.shift();
                list.push({
                  label: element.term,
                  category: `<a href="/tools/search/#!/?query=group_name_suggest:${req.term}*"><b>Group</b> suggestions (${numFound})</a>`,
                  payload: `/data/genegroup/#!/group/${element.payload}`,
                });
                if (count === 5) {
                  break;
                }
                count++;
              }
    
              count = 1;
              numFound = data.suggest.pageTitleBlendSuggester[req.term].numFound;
              data.suggest.pageTitleBlendSuggester[req.term].suggestions.sort(
                (a, b) => {
                  return b.weight - a.weight || a.term.length - b.term.length;
                }
              );
              while (
                data.suggest.pageTitleBlendSuggester[req.term].suggestions.length
              ) {
                const element = data.suggest.pageTitleBlendSuggester[
                  req.term
                ].suggestions.shift();
                list.push({
                  label: element.term,
                  category: `<a href="/tools/search/#!/?query=page_name_suggest:${req.term}*"><b>Page</b> suggestions (${numFound})</a>`,
                  payload: element.payload,
                });
                if (count === 5) {
                  break;
                }
                count++;
              }
    
              res(list);
            },
          });
        },
        select: function (event, ui) {
          $(this).val(ui.item.value);
          window.location = ui.item.payload;
          //$(this).closest("form").trigger("submit");
          console.log(ui.item);
        }
      });
    });


  }

  search(query) {
    if (this.previousQuery && this.previousQuery === query){
      return;
    }
    this.previousQuery = query;
    this._$window.location.href = '/tools/search/#!/?query='+query;
    return;
  }

  keypressSearch(keyEvent, query) {
    if (keyEvent.which === 13){
      this.search(query);
    }
  }
}

let SearchBar = {
  controller: SearchBarCtrl,
  controllerAs: 'vm',
  templateUrl: 'components/search-bar/search-bar.html'
};

export default SearchBar;