angular.module('hgnc.symbolReport')
       .controller('HGNCDataPanelCtrl', HGNCDataPanelCtrl);
HGNCDataPanelCtrl.$inject = ['$scope', '$log', 'helpModal'];
function HGNCDataPanelCtrl($scope, $log, helpModal){
  var ctrl = this;
  ctrl.openHelp = helpModal.open;
  
  ctrl.arryLen = function(arry){
    $log.info(arry);
    $log.info(arry.length);
    return arry.length;
  };


  $scope.$watch( 'ctrl.hgncData', function( hgncData ) {
    ctrl.data = [];
    ctrl.altSymbolMultiCol = {
      'Previous symbols': false,
      'Alias symbols': false
    };

    var hgncSections = [
      ['symbol',              'Approved symbol',      'app_sym'],
      ['name',                'Approved name',        'app_name'],
      ['locus_type',          'Locus type',           'locus_type'],
      ['hgnc_id',             'HGNC ID',              'hgnc_id'],
      ['prev_symbols',        'Previous symbols',     'prev_syms'],
      ['prev_names',          'Previous names',       'prev_names'],
      ['alias_symbols',       'Alias symbols',        'alias_symbols'],
      ['alias_names',         'Alias names',          'alias_names'],
      ['chromosome_location', 'Chromosomal location', 'chromosome_location'],
      ['families',            'Gene families',        'gene_fam']
    ];
    
    hgncSections.forEach(function(item, index) {
      var section = {
        label: item[1],
        helpURL: '/help/symbol-report/index.html#' + item[2]
      };
      if(hgncData[item[0]]){

        if(item[0] === 'prev_symbols'){
          if(hgncData[item[0]].length > 4){
            ctrl.altSymbolMultiCol['Previous symbols'] =  true;
          }
        }
        if(item[0] === 'alias_symbols'){
          if(hgncData[item[0]].length > 4){
            ctrl.altSymbolMultiCol['Alias symbols'] =  true;
          }
        }

        if(hgncData[item[0]].constructor === Array){
          section.values = hgncData[item[0]];
        } else {
          section.values = [
            hgncData[item[0]]
          ];
        }
        ctrl.data.push(section);
      }
    });
  });
}