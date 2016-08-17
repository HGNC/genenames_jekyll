angular
  .module('hgnc.search')
  .factory('search', search);

search.$inject = ['$location', '$q', '$http', '$log'];

function search ($location, $q, $http, $log){
  return {
    getResult: getSearchResults,
    getMoreRows: getMoreSearchResults,
    createURL: createURL
  };

  function createURL(){
    var ajaxURL = {
      '/all': '/cgi-bin/search/all',
      '/genes': '/cgi-bin/search/gene',
      '/families': '/cgi-bin/search/family',
      '/site': '/cgi-bin/search/site'
    };

    var searchURL = ajaxURL[$location.path()] || '/cgi-bin/search/all';

    var params = [];
    var paramObjs = $location.search();

    for (var param in paramObjs){
      if( typeof paramObjs[param] === 'string'){
        params.push(param + '=' + paramObjs[param]);
      } else {
        var multiParams = paramObjs[param];
        for (var i=0; i<multiParams.length; i++){
          params.push(param + '=' + multiParams[i]);
        }
      }
    }
    if(params.length){
      searchURL = searchURL + '?' + params.join('&');  
    }
    return searchURL;
  }

  function getMoreSearchResults(option){
    var url = createURL();
    if(url.match(/rows=\d*/g)){
      url = url.replace(/rows=\d*/, 'rows=' + option.id);
    } else if(url.match(/\?/g)) {
      url = url+'&rows='+option.id;
    }
    else {
      url = url+'?rows='+option.id;
    }
    return getSearchResults(url);
  }

  function getSearchResults(url){
    url = url || createURL();
    return $http.get(url)
                .then(getSearchResultsComplete)
                .catch(getSearchResultsFailed);

    function getSearchResultsComplete(response){
      for (var i = 0; i < response.data.documents.length; i++) {
        var j;
        if(response.data.documents[i].type === 'gene'){
          for (j = 0; j < response.data.documents[i].display.length; j++){
            if(response.data.documents[i].display[j].label === 'HGNC ID'){
              response.data.documents[i].url = '/data/gene-symbol-report/#!/hgnc_id/';
              response.data.documents[i].url += response.data.documents[i].display[j].value;
              break;
            }
          }
        }
        if(response.data.documents[i].type === 'family'){
          for (j = 0; j < response.data.documents[i].display.length; j++){
            if(
              response.data.documents[i].display[j].label === 'HGNC Family ID' ||
              response.data.documents[i].display[j].label === 'HGNC family ID'
            ){
              response.data.documents[i].url = '/data/genefamily/#!/set/';
              response.data.documents[i].url += response.data.documents[i].display[j].value;
              break;
            }
          }

        }
      }
      var data = {};
      if (response.data.documents) {
        data.documents = response.data.documents;
      }
      if (response.data.facets) {
        data.facets = response.data.facets;
      }
      if (response.data.filters) {
        data.filters = response.data.filters;
      }
      /* jshint camelcase: false */
      data.pageData = {
        page: response.data.page,
        query: response.data.query,
        rows_in_page: response.data.rows_in_page,
        rows: response.data.rows,
        total_pages: response.data.total_pages,
        num_found: response.data.num_found,
        previous_page: response.data.previous_page,
        url: response.data.url,
        start_row: response.data.start_row,
      };
      response.data = data;
      return response.data;
    }

    function getSearchResultsFailed(error){
      $log.error('XHR Failed for getSearchResult.' + error.data);
    }
  }
}