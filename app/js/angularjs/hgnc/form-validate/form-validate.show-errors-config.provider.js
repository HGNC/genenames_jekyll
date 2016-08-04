/*global angular:false */
angular.module('hgnc.formValidate')
       .provider('showErrorsConfig', showErrorsConfig);

function showErrorsConfig() {
  var _showSuccess;
  _showSuccess = false;
  this.showSuccess = function (showSuccess) {
    _showSuccess = showSuccess;
    return _showSuccess;
  };
  this.$get = function () {
    return { showSuccess: _showSuccess };
  };
}