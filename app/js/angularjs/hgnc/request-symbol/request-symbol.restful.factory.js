angular
  .module('hgnc.requestSymbol')
  .factory('requestSymbolService', requestSymbolService);

requestSymbolService.$inject = ['$location', '$q', '$httpParamSerializerJQLike', '$http', '$exceptionHandler', '$log'];

function requestSymbolService ($location, $q, $httpParamSerializerJQLike, $http, $exceptionHandler, $log){
  return {
    submit: submit
  };


  function submit(params){
    var url = '/cgi-bin/contact/request-symbol';
    
    return $http({
      url: url,
      method: 'POST',
      data: $httpParamSerializerJQLike(params),
      headers : {
       'Content-Type': 'application/x-www-form-urlencoded'
      },
    }).then(submitComplete).catch(submitFailed);
    
    function submitComplete(response){
      return response.data;
    }

    function submitFailed(error){
      $exceptionHandler(error.data);
      return $q.reject(error);
    }
  }
}