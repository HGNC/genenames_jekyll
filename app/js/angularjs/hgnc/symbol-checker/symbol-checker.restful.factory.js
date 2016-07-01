angular
  .module('hgnc.symbolChecker')
  .factory('symbolCheckerService', symbolCheckerService);

symbolCheckerService.$inject = ['$location', '$q', '$httpParamSerializerJQLike', '$http', '$exceptionHandler', '$log'];

function symbolCheckerService ($location, $q, $httpParamSerializerJQLike, $http, $exceptionHandler, $log){
  return {
    submit: submit
  };


  function submit(params){
    var url = '/cgi-bin/ajax/tools/symbol-check';
    
    return $http({
      url: url,
      method: 'POST',
      data: $httpParamSerializerJQLike(params),
      headers : {
       'Content-Type': 'application/x-www-form-urlencoded'
      },
    }).then(submitComplete).catch(submitFailed);
    
    function submitComplete(response){
      return response;
    }

    function submitFailed(error){
      $exceptionHandler(error.data);
      return $q.reject(error);
    }
  }
}