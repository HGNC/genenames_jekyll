angular
  .module('hgnc.symbolReport')
  .factory('symbolReport', symbolReport);

symbolReport.$inject = ['$location', '$q', '$http', '$exceptionHandler', '$log'];

function symbolReport ($location, $q, $http, $exceptionHandler, $log){
  return {
    getReport: getSymbolReport,
    getParam: getParam,
    getHCOP: getHCOP
  };

  function getSymbolReport(param){

    var url = '/cgi-bin/ajax/report/symbol?'+param;
    
    return $http.get(url)
                .then(getSymbolReportComplete)
                .catch(getSymbolReportFailed);
    /*jshint camelcase: false */
    function getSymbolReportComplete(response){
      if(response.data.external_resources.references){
        var pubmedIDs = [];
        for (var i=0; i<response.data.external_resources.references.pubmed_ids.length; i++){
          pubmedIDs.push(response.data.external_resources.references.pubmed_ids[i].id);
        }
        response.data.external_resources.references.pubmed_ids = pubmedIDs.join();
      }
      return response.data;
    }
    /*jshint camelcase: true */
    function getSymbolReportFailed(error){
      $exceptionHandler('XHR Failed for getSymbolReport.' + error.data);
    }
  }

  function getParam(){
    var params = $location.path().split('/');
    var ajaxParam;
    if(params[1] === 'hgnc_id'){
      ajaxParam = 'id='+params[2];
    } else if (params[1] === 'symbol'){
      ajaxParam = 'symbol='+params[2];
    } else {
      throw new Error('No HGNC ID or symbol was provided in the URL!');
    }
    return ajaxParam;
  }

  function getHCOP(hgncID){
    var url = '/cgi-bin/ajax/report/hcop?q_type=hgnc&q='+hgncID+'&q_tax_id=9606&t_tax_id=all';
    return $http.get(url)
                .then(getHCOPComplete)
                .catch(getHCOPFailed);

    function getHCOPComplete(response){
      return response.data;
    }

    function getHCOPFailed(error){
      $exceptionHandler('XHR Failed for get HCOP data.' + error.data);
    }
  }
}