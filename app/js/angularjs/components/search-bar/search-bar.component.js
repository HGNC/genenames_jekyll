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
              let count = 0;
              while (data.suggest.symbolSuggester[req.term].suggestions.length) {
                count++;
                const element = data.suggest.symbolSuggester[
                  req.term
                ].suggestions.shift();
                list.push({
                  label: element.term,
                  category: `<b>Gene symbol suggestions</b>`,
                  payload: `/data/gene-symbol-report/#!/hgnc_id/${element.payload}`,
                });
                if (count === 5) {
                  break;
                }
              }
              if(numFound && numFound - count){
                list.push({
                  label: `<em>See all ${numFound} gene symbols starting with ${req.term}</em>`,
                  category: `<b>Gene symbol suggestions</b>`,
                  payload: `/tools/search/#!/?query=gene_symbol_edge_ngrams:${req.term}`
                });
              }
              
              numFound = data.suggest.prevSymbolSuggester[req.term].numFound;
              count = 0;
              while (data.suggest.prevSymbolSuggester[req.term].suggestions.length) {
                count++;
                const element = data.suggest.prevSymbolSuggester[
                  req.term
                ].suggestions.shift();
                list.push({
                  label: element.term,
                  category: `<b>Previous symbol suggestions</b>`,
                  payload: `/data/gene-symbol-report/#!/hgnc_id/${element.payload}`,
                });
                if (count === 5) {
                  break;
                }   
              }
              if(numFound && numFound - count){
                list.push({
                  label: `<em>See all ${numFound} previous symbols starting with ${req.term}</em>`,
                  category: `<b>Previous symbol suggestions</b>`,
                  payload: `/tools/search/#!/?query=prev_gene_symbol_edge_ngrams:${req.term}`
                });
              }

              numFound = data.suggest.aliasSymbolSuggester[req.term].numFound;
              count = 0;
              while (data.suggest.aliasSymbolSuggester[req.term].suggestions.length) {
                count++;
                const element = data.suggest.aliasSymbolSuggester[
                  req.term
                ].suggestions.shift();
                list.push({
                  label: element.term,
                  category: `<b>Alias symbol suggestions</b>`,
                  payload: `/data/gene-symbol-report/#!/hgnc_id/${element.payload}`,
                });
                if (count === 5) {
                  break;
                }
              }
              if(numFound && numFound - count){
                list.push({
                  label: `<em>See all ${numFound} alias symbols starting with ${req.term}</em>`,
                  category: `<b>Alias symbol suggestions</b>`,
                  payload: `/tools/search/#!/?query=alias_gene_symbol_edge_ngrams:${req.term}`
                });
              }
    
              count = 0;
              numFound = data.suggest.nameBlendSuggester[req.term].numFound;
              data.suggest.nameBlendSuggester[req.term].suggestions.sort((a, b) => {
                return b.weight - a.weight || a.term.length - b.term.length;
              });
              while (data.suggest.nameBlendSuggester[req.term].suggestions.length) {
                count++;
                const element = data.suggest.nameBlendSuggester[
                  req.term
                ].suggestions.shift();
                list.push({
                  label: element.term,
                  category: `<b>Gene name suggestions</b>`,
                  payload: `/data/gene-symbol-report/#!/hgnc_id/${element.payload}`,
                });
                if (count === 5) {
                  break;
                }
              }
              if(numFound && numFound - count){
                list.push({
                  label: `<em>See all ${numFound} gene names containing ${req.term}</em>`,
                  category: `<b>Gene name suggestions</b>`,
                  payload: `/tools/search/#!/?query=gene_name:${req.term}*`
                });
              }
    
              count = 0;
              numFound = data.suggest.groupNameBlendSuggester[req.term].numFound;
              data.suggest.groupNameBlendSuggester[req.term].suggestions.sort(
                (a, b) => {
                  return b.weight - a.weight || a.term.length - b.term.length;
                }
              );
              while (
                data.suggest.groupNameBlendSuggester[req.term].suggestions.length
              ) {
                count++;
                const element = data.suggest.groupNameBlendSuggester[
                  req.term
                ].suggestions.shift();
                list.push({
                  label: element.term,
                  category: `<b>Group name suggestions</b>`,
                  payload: `/data/genegroup/#!/group/${element.payload}`,
                });
                if (count === 5) {
                  break;
                }
              }
              if(numFound && numFound - count){
                list.push({
                  label: `<em>See all ${numFound} group names containing ${req.term}</em>`,
                  category: `<b>Group name suggestions</b>`,
                  payload: `/tools/search/#!/?query=group_name:${req.term}*`
                });
              }
    
              count = 0;
              numFound = data.suggest.pageTitleBlendSuggester[req.term].numFound;
              data.suggest.pageTitleBlendSuggester[req.term].suggestions.sort(
                (a, b) => {
                  return b.weight - a.weight || a.term.length - b.term.length;
                }
              );
              while (
                data.suggest.pageTitleBlendSuggester[req.term].suggestions.length
              ) {
                count++;
                const element = data.suggest.pageTitleBlendSuggester[
                  req.term
                ].suggestions.shift();
                list.push({
                  label: element.term,
                  category: `<b>Page title suggestions</b>`,
                  payload: element.payload,
                });
                if (count === 5) {
                  break;
                }
              }
              if(numFound && numFound - count){
                list.push({
                  label: `<em>See all ${numFound} page titles containing ${req.term}</em>`,
                  category: `<b>Page title suggestions</b>`,
                  payload: `/tools/search/#!/?query=page_title:${req.term}*`
                });
              }

              res(list);
            },
          });
        },
        select: function (event, ui) {
          window.location = ui.item.payload;
        },
        focus: function( event, ui ) {
          const re = new RegExp('See\\sall\\s\\d+');
          if (re.test(ui.item.value)){
            ui.item.value = '';
          }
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