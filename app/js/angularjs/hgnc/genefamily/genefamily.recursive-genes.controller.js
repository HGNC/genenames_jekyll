angular.module('hgnc.genefamily')
       .controller('GenesInBranchCtrl', GenesInBranchCtrl);
GenesInBranchCtrl.$inject = ['NgTableParams', '$exceptionHandler', '$log', 'genefamilyService', 'modal'];
function GenesInBranchCtrl(NgTableParams, $exceptionHandler, $log, genefamilyService, modal){
  var ctrl = this;
  ctrl.showTable = false;

  ctrl.toggleTable = function (){
    ctrl.showTable = ctrl.showTable ? false : true;
  };

  ctrl.$onChanges = function (changesObj) {
    
    if(changesObj.family.currentValue){
      genefamilyService.getGenesRecursively(changesObj.family.currentValue)
        .then(function(response){
          ctrl.genesR = response.data;
          if (! ctrl.genesR){
            if(response.status !== 204){
              $exceptionHandler('Unknown error. No status returned');
            } else {
              $log.info('Family recursive genes not found');
              ctrl.genesRMessage = 'Family recursive genes not found';
            }
          } else {
            var count = ctrl.genesR.length;
            var dset = ctrl.genesR;
            ctrl.tableParams = new NgTableParams({count: count}, {dataset: dset, counts:[]});
          }
        })
        .catch(function(error){
          ctrl.genesRError = error.statusText;
          $exceptionHandler(error);
        });

      genefamilyService.getRecursiveLocusTypeStats(changesObj.family.currentValue)
        .then(function(response){
          ctrl.stats = response.data;
          if (! ctrl.stats){
            if(response.status !== 204){
              $exceptionHandler('Unknown error. No status returned');
            } else {
              ctrl.message = 'Family stats not found';
              $log.info('Family stats not found');
            }
          }
        })
        .catch(function(error){
          ctrl.errorrror = error.statusText;
          $exceptionHandler(error);
        });
    }
  };

  ctrl.showStats = function (){
    var html = '<table class="table table-condensed stats">';
    html += '<tbody>';
    for (var i = 0; i < ctrl.stats.locusTypes.length; i++) {
      html += '<tr><th>'+ctrl.stats.locusTypes[i].locusType+'</th>';
      html += '<td data-th="'+ctrl.stats.locusTypes[i].locusType+'">';
      html += '<span class="indent">'+ctrl.stats.locusTypes[i].count+'</span>';
      html += '</td></tr>';
    }
    html += '</tbody>';
    html += '<tfoot><tr>';
    html += '<th>Total</th>';
    html += '<td data-th="Total"><span class="indent">'+ctrl.stats.total+'</span></td>';
    html += '</tr></tfoot>';
    html += '</table>';

    modal.open({
      title: 'Locus types within subset families',
      content: html
    });
  };
}