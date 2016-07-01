angular
  .module('hgnc.hcop')
  .factory('hcopResultService', hcopResultService);

hcopResultService.$inject = ['$location', '$q', '$http', '$exceptionHandler', '$log'];

function hcopResultService ($location, $q, $http, $exceptionHandler, $log){
  return {
    getResult: getResult,
    getSymbols: getMatchingSymbols
  };


  function getResult(params){
    var baseUrl = '/cgi-bin/ajax/report/hcop';
    
    var query = params.query;
    query = query.replace(/[\*]/g, '%');
    query = query.replace(/[%]/g, function(m){
      return (m === '"' || m === '\\') ? " " : "%" + m.charCodeAt(0).toString(16);
    });

    var urlParams = [
      'q_type='+params.qType,
      'q='+query,
      'q_tax_id='+params.qTaxID
    ];
    for (var i = 0; i < params.tTaxIDs.length; i++) {
      urlParams.push('t_tax_id='+params.tTaxIDs[i]);
    }
    var url = baseUrl + '?' + urlParams.join('&');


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


  function getMatchingSymbols(params){
    var baseUrl = '/cgi-bin/ajax/report/hcop-symbols';
    var query = params.query;
    query = query.replace(/[\*]/g, '%');
    query = query.replace(/[%]/g, function(m){
      return (m === '"' || m === '\\') ? " " : "%" + m.charCodeAt(0).toString(16);
    });
    var suffix = 'a';
    if(params.qTaxID !== 9606){
      suffix = 'b';
    }
    var urlParams = [
      'q='+query,
      'suffix='+suffix,
      'taxID='+params.qTaxID
    ];
    var url = baseUrl + '?' + urlParams.join('&');

    return $http.get(url)
                .then(getSymbolsComplete)
                .catch(getSymbolsFailed);

    function getSymbolsComplete(response){
      return response.data;
    }

    function getSymbolsFailed(error){
      $exceptionHandler('XHR Failed for get HCOP symbols data.' + error.data);
    } 
  }
}