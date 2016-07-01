/* globals PredictionCtrl */
angular.module('hgnc.hcop').component('hcopPrediction',{
  templateUrl: '/partial/hcop/prediction.html',
  bindings: {
    prediction: '<',
    reciprocalSearch: '&'
  },
  controllerAs: 'ctrl',
  controller: PredictionCtrl
});