angular
  .module('hgnc.downloadFiles')
  .factory('geneSymbolStats', geneSymbolStats);

geneSymbolStats.$inject = ['$q', '$http', '$exceptionHandler', '$log'];

function geneSymbolStats ($q, $http, $exceptionHandler, $log){
  return {
    getReferenceStats: getReferenceStats,
    getAltLociStats: getAltLociStats,
    getTotalStats: getTotalStats
  };

  function getTotalStats(){
    var url = '/cgi-bin/ajax/statistics/symbol-reports-by-chromosome';
    return $http.get(url)
                .then(getSymbolReportComplete)
                .catch(getSymbolReportFailed);

    function getTotalStatsComplete(response){
      return response.data;
    }

    function getTotalStatsFailed(error){
      $exceptionHandler('XHR Failed for getTotalStats.' + error.data);
    }
  }

  function getAltLociStats(chr){
    var url = '/cgi-bin/ajax/statistics/symbol-reports-by-chromosome?ref-type=alt&chr='+chr;
    return $http.get(url)
                .then(getAltLociStatsComplete)
                .catch(getAltLociStatsFailed);

    function getAltLociStatsComplete(response){
      return response.data;
    }

    function getAltLociStatsFailed(error){
      $exceptionHandler('XHR Failed for getAltLociStats.' + error.data);
    }
  }

  function getReferenceStats(chr){
    var url = '/cgi-bin/ajax/statistics/symbol-reports-by-chromosome?ref-type=reference&chr='+chr;
    return $http.get(url)
                .then(getReferenceStatsComplete)
                .catch(getReferenceStatsFailed);

    function getReferenceStatsComplete(response){
      return response.data;
    }

    function getReferenceStatsFailed(error){
      $exceptionHandler('XHR Failed for getReferenceStats.' + error.data);
    }
  }
};