/*global angular:false */

angular
  .module('hgnc.genefamiliesIndex')
  .factory('genefamiliesIndexService', genefamiliesIndexService);

genefamiliesIndexService.$inject = ['$location', '$q', '$httpParamSerializerJQLike', '$http', '$exceptionHandler', '$log'];

function genefamiliesIndexService ($location, $q, $httpParamSerializerJQLike, $http, $exceptionHandler, $log){
  return {
    getAllFamilies: getAllFamilies
  };


  function getAllFamilies(params){
    var url = '/cgi-bin/genefamily/index';
    return $http.get(url)
                .then(getAllFamiliesComplete)
                .catch(getAllFamiliesFailed);
    
    function getAllFamiliesComplete(response){
      return response;
    }

    function getAllFamiliesFailed(error){
      $exceptionHandler(error.data);
      return $q.reject(error);
    }
  }
}