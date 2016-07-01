angular
  .module('hgnc.hcop')
  .controller('BulkDownloadCtrl', BulkDownloadCtrl);
BulkDownloadCtrl.$inject = ['$window', '$log'];
function BulkDownloadCtrl($window, $log){
  var ctrl = this;
  ctrl.bulkOrth = 'chimpanzee';
  ctrl.bulkOrthCols = 'six';
  ctrl.bulkAllCols = 'seven';

  ctrl.downloadComparisons = function(){
    var file = [
      'human_',
      ctrl.bulkOrth,
      '_hcop_',
      ctrl.bulkOrthCols,
      '_column.txt.gz'
    ].join('');
    $log.info(file);
    redirect(file);
  };

  ctrl.downloadAll = function(){
    var file = [
      'human_all_hcop_',
      ctrl.bulkAllCols,
      '_column.txt.gz'
    ].join('');
    $log.info(file);
    redirect(file);
  };

  function redirect(file){
    $window.location.href = 'ftp://ftp.ebi.ac.uk/pub/databases/genenames/hcop/'+file;
  }
}