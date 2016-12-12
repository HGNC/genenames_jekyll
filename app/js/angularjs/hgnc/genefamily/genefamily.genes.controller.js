angular.module('hgnc.genefamily')
       .controller('GenesInNodeCtrl', GenesInNodeCtrl);
GenesInNodeCtrl.$inject = ['NgTableParams', '$exceptionHandler', '$log', 'genefamilyService', 'modal'];

function GenesInNodeCtrl(NgTableParams, $exceptionHandler, $log, genefamilyService, modal){
  
  var ctrl = this;
  ctrl.$onChanges = function (changesObj) {
    ctrl.tableParams = new NgTableParams({count: ctrl.genes.length}, {dataset: ctrl.genes, counts:[]});
    ctrl.showTable = true;

    genefamilyService.getLocusTypeStats(ctrl.family)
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
  };
  
  ctrl.toggleTable = function (){
    ctrl.showTable = ctrl.showTable ? false : true;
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
    html += '<tfoot><tr><th>Total</th>';
    html += '<td data-th="Total"><span class="indent">'+ctrl.stats.total+'</span></td>';
    html += '</tr></tfoot>';
    html += '</table>';

    modal.open({
      title: 'Locus types in the family',
      content: html
    });
  };
}