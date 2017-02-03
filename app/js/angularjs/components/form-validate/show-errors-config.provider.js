function showErrorsConfig() {
  let _showSuccess = false;
  this.showSuccess = function (showSuccess) {
    _showSuccess = showSuccess;
    return _showSuccess;
  };
  this.$get = function () {
    return { showSuccess: _showSuccess };
  };
}

export default showErrorsConfig;