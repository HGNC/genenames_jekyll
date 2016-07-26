/*global angular:false */

angular
  .module('hgnc.genefamily')
  .factory('genefamilyService', genefamilyService);

genefamilyService.$inject = ['$location', '$q', '$httpParamSerializerJQLike', '$http', '$exceptionHandler', '$log'];

function genefamilyService ($location, $q, $httpParamSerializerJQLike, $http, $exceptionHandler, $log){
  return {
    getFamily: getFamily,
    getConnections: getFamilyConnections,
    getFamilyIndex: getFamilyIndex,
    getLocusTypeStats: getLocusTypeStats,
    getRecursiveLocusTypeStats: getRecursiveLocusTypeStats,
    getGenesRecursively: getGenesRecursively,
  };


  function getFamily(id){
    var baseurl = '/cgi-bin/genefamily/set';
    var url = baseurl + '?id=' + id;
    return $http.get(url)
                .then(getFamilyComplete)
                .catch(getFamilyFailed);
    
    function getFamilyComplete(response){
      return response;
    }

    function getFamilyFailed(error){
      $exceptionHandler(error.data);
      return $q.reject(error);
    }
  }

  function getFamilyConnections(id){
    var baseurl = '/cgi-bin/genefamily/connections';
    var url = baseurl + '?id=' + id;
    return $http.get(url)
                .then(getFamilyConnectionsComplete)
                .catch(getFamilyConnectionsFailed);
    
    function getFamilyConnectionsComplete(response){
      return response;
    }

    function getFamilyConnectionsFailed(error){
      $exceptionHandler(error.data);
      return $q.reject(error);
    }
  }

  function getFamilyIndex(){
    var url = '/cgi-bin/genefamily/index';
    return $http.get(url)
                .then(getFamilyIndexComplete)
                .catch(getFamilyIndexFailed);
    
    function getFamilyIndexComplete(response){
      return response;
    }

    function getFamilyIndexFailed(error){
      $exceptionHandler(error.data);
      return $q.reject(error);
    }
  }

  function getLocusTypeStats(id){
    var baseurl = '/cgi-bin/genefamily/locus-type-stats';
    var url = baseurl + '?id=' + id;
    return $http.get(url)
                .then(getLocusTypeStatsComplete)
                .catch(getLocusTypeStatsFailed);
    
    function getLocusTypeStatsComplete(response){
      return response;
    }

    function getLocusTypeStatsFailed(error){
      $exceptionHandler(error.data);
      return $q.reject(error);
    }
  }

  function getRecursiveLocusTypeStats(id){
    var baseurl = '/cgi-bin/genefamily/locus-type-stats';
    var url = baseurl + '?id=' + id + '&recursive=true';
    return $http.get(url)
                .then(getRecursiveLocusTypeStatsComplete)
                .catch(getRecursiveLocusTypeStatsFailed);
    
    function getRecursiveLocusTypeStatsComplete(response){
      return response;
    }

    function getRecursiveLocusTypeStatsFailed(error){
      $exceptionHandler(error.data);
      return $q.reject(error);
    }
  }

  function getGenesRecursively(id){
    var baseurl = '/cgi-bin/genefamily/all-genes-under-hierarchy';
    var url = baseurl + '?id=' + id;
    return $http.get(url)
                .then(getGenesRecursivelyComplete)
                .catch(getGenesRecursivelyFailed);
    
    function getGenesRecursivelyComplete(response){
      return response;
    }

    function getGenesRecursivelyFailed(error){
      $exceptionHandler(error.data);
      return $q.reject(error);
    }
  }

}