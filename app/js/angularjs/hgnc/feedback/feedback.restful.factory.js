angular
  .module('hgnc.feedback')
  .factory('feedbackService', feedbackService);

feedbackService.$inject = ['$location', '$q', '$httpParamSerializerJQLike', '$http', '$exceptionHandler', '$log'];

function feedbackService ($location, $q, $httpParamSerializerJQLike, $http, $exceptionHandler, $log){
  return {
    submit: submit
  };


  function submit(params){
    var url = '/cgi-bin/contact/feedback';
    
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