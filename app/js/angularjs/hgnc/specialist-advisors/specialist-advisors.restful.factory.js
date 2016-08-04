/*global angular:false */

angular
  .module('hgnc.specialistAdvisors')
  .factory('specialistAdvisorsService', specialistAdvisorsService);

specialistAdvisorsService.$inject = [
  '$location', '$q', '$httpParamSerializerJQLike',
  '$http', '$exceptionHandler', '$log'
];

function specialistAdvisorsService (
  $location, $q, $httpParamSerializerJQLike,
  $http, $exceptionHandler, $log
){
  return {
    getAllAdvisors: getAllAdvisors
  };


  function getAllAdvisors(params){
    var url = '/cgi-bin/advisor/index';
    return $http.get(url)
                .then(getAllAdvisorsComplete)
                .catch(getAllAdvisorsFailed);
    
    function getAllAdvisorsComplete(response){
      return response;
    }

    function getAllAdvisorsFailed(error){
      $exceptionHandler(error.data);
      return $q.reject(error);
    }
  }
}