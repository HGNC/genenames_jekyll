/*global angular:false */
angular
  .module('hgnc.customDownloads')
  .factory('customDownloadsService', customDownloadsService);

customDownloadsService.$inject = ['$q', '$http', '$exceptionHandler', '$log'];

function customDownloadsService ($q, $http, $exceptionHandler, $log){
  return {
    queryDB: queryDB
  };

  function queryDB(){
    var url = '/cgi-bin/ajax/download/by-query';
    return $http.get(url)
                .then(getSymbolReportComplete)
                .catch(getSymbolReportFailed);

    function queryDBComplete(response){
      return response.data;
    }

    function queryDBFailed(error){
      $exceptionHandler('XHR Failed for getTotalStats.' + error.data);
    }
  }
};