angular
  .module('hgnc.hcop')
  .constant('Modernizr', Modernizr);

angular
  .module('hgnc.hcop')
  .controller('HCOPFormCtrl', HCOPFormCtrl);
HCOPFormCtrl.$inject = [
  '$scope', '$location', '$log', '$sce', '$exceptionHandler',
  '$queueFactory', 'hcopResultService', 'Modernizr', 'HCOPFileSaver'
];
function HCOPFormCtrl(
  $scope, $location, $log, $sce, $exceptionHandler,
  $queueFactory, hcopResultService, Modernizr, HCOPFileSaver
){
  var ctrl = this;
  
  ctrl.browser = {
    supportsFileReading: Modernizr.filereader
  };

  ctrl.querySpecies = [
    {
      name:  'Human',
      value: 9606,
      filter: true,
      disabled: true
    },
    {
      name:  'Chimp',
      value: 9598,
      filter: true,
      disabled: false
    },
    {
      name:  'Macaque',
      value: 9544,
      filter: true,
      disabled: false
    },
    {
      name:  'Mouse',
      value: 10090,
      filter: true,
      disabled: false
    },
    {
      name:  'Rat',
      value: 10116,
      filter: true,
      disabled: false
    },
    {
      name:  'Dog',
      value: 9615,
      filter: true,
      disabled: false
    },
    {
      name:  'Horse',
      value: 9796,
      filter: true,
      disabled: false
    },
    {
      name:  'Cow',
      value: 9913,
      filter: true,
      disabled: false
    },
    {
      name:  'Opossum',
      value: 13616,
      filter: true,
      disabled: false
    },
    {
      name:  'Pig',
      value: 9823,
      filter: true,
      disabled: false
    },
    {
      name:  'Platypus',
      value: 9258,
      filter: true,
      disabled: false
    },
    {
      name:  'Chicken',
      value: 9031,
      filter: true,
      disabled: false
    },
    {
      name:  'Anole lizard',
      value: 28377,
      filter: true,
      disabled: false
    },
    {
      name:  'Xenopus',
      value: 8364,
      filter: true,
      disabled: false
    },
    {
      name:  'Zebrafish',
      value: 7955,
      filter: true,
      disabled: false
    },
    {
      name:  'C.elegans',
      value: 6239,
      filter: true,
      disabled: false
    },
    {
      name:  'Fruitfly',
      value: 7227,
      filter: true,
      disabled: false
    },
    {
      name:  'S.cerevisiae',
      value: 4932,
      filter: true,
      disabled: false
    }
  ];

  ctrl.resources = [
    {
      name:   'EggNOG',
      icon:   '/img/eggnog_favicon.png',
      logo:   '/img/eggnog_logo.png',
      value:  'eggnog',
      filter: false,
      disabled: true
    },
    {
      name:   'Ensembl',
      icon:   '/img/ensembl_favicon.png',
      logo:   '/img/ensembl_logo.png',
      value:  'ensembl',
      filter: false,
      disabled: true
    },
    {
      name:   'HGNC',
      icon:   '/img/hgnc_favicon.png',
      logo:   '/img/hgnc_logo.png',
      value:  'hgnc',
      filter: false,
      disabled: true
    },
    {
      name:   'HomoloGene',
      icon:   '/img/homologene_favicon.png',
      logo:   '/img/homologene_logo.png',
      value:  'homologene',
      filter: false,
      disabled: true
    },
    {
      name:   'Inparanoid',
      icon:   '/img/inparanoid_favicon.png',
      logo:   '/img/inparanoid_logo.png',
      value:  'inparanoid',
      filter: false,
      disabled: true
    },
    {
      name:   'OMA',
      icon:   '/img/oma_favicon.png',
      logo:   '/img/oma_logo.png',
      value:  'oma',
      filter: false,
      disabled: true
    },
    {
      name:   'OrthoDB',
      icon:   '/img/orthodb_favicon.png',
      logo:   '/img/orthodb_logo.png',
      value:  'orthodb',
      filter: false,
      disabled: true
    },
    {
      name:   'OrthoMCL',
      icon:   '/img/orthomcl_favicon.png',
      logo:   '/img/orthomcl_logo.png',
      value:  'orthomcl',
      filter: false,
      disabled: true
    },
    {
      name:   'Panther',
      icon:   '/img/panther_favicon.png',
      logo:   '/img/panther_logo.png',
      value:  'panther',
      filter: false,
      disabled: true
    },
    {
      name:   'PhylomeDB',
      icon:   '/img/phylomedb_favicon.png',
      logo:   '/img/phylomedb_logo.png',
      value:  'phylomedb',
      filter: false,
      disabled: true
    },
    {
      name:   'Treefam',
      icon:   '/img/treefam_favicon.png',
      logo:   '/img/treefam_logo.png',
      value:  'treefam',
      filter: false,
      disabled: true
    },
    {
      name:   'ZFIN',
      icon:   '/img/zfin_favicon.png',
      logo:   '/img/zfin_logo.png',
      value:  'zfin',
      filter: false,
      disabled: true
    }
  ];

  ctrl.queryTypesArchive = {
    9606:  [
      {value: 'symbol',  name: 'Approved symbol(s)'},
      {value: 'name',    name: 'Approved name contains'},
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'},
      {value: 'hgnc',    name: 'HGNC ID(s)'}
    ],//Human
    9598:  [
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'}
    ],//Chimp
    9544:  [
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'}
    ],//Macaque 
    10090: [
      {value: 'symbol',  name: 'Approved symbol(s)'},
      {value: 'name',    name: 'Approved name contains'},
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'},
      {value: 'mgi',     name: 'MGI ID(s)'}
    ],//Mouse
    10116: [
      {value: 'symbol',  name: 'Approved symbol(s)'},
      {value: 'name',    name: 'Approved name contains'},
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'},
      {value: 'rgd',     name: 'RGD ID(s)'}
    ],//Rat
    9615:  [
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'}
    ],//Dog
    9796:  [
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'}
    ],//Horse
    9913:  [
      {value: 'symbol',  name: 'Approved symbol(s)'},
      {value: 'name',    name: 'Approved name contains'},
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'}
    ],//Cow
    9823:  [
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'}
    ],//Pig
    13616: [
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'}
    ],//Opossum
    9258:  [
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'}
    ],//Platypus
    9031:  [
      {value: 'symbol',  name: 'Approved symbol(s)'},
      {value: 'name',    name: 'Approved name contains'},
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'}
    ],//Chicken
    28377: [
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'}
    ],//Anole lizard
    8364:  [
      {value: 'symbol',  name: 'Approved symbol(s)'},
      {value: 'name',    name: 'Approved name contains'},
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'},
      {value: 'xenbase', name: 'XENBASE ID(s)'}
    ],//Xenopus
    7955:  [
      {value: 'symbol',  name: 'Approved symbol(s)'},
      {value: 'name',    name: 'Approved name contains'},
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'},
      {value: 'zfin',    name: 'ZFIN ID(s)'}
    ],//Zebrafish
    6239:  [
      {value: 'symbol',  name: 'Approved symbol(s)'},
      {value: 'name',    name: 'Approved name contains'},
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'}
    ],//Nematode
    7227:  [
      {value: 'symbol',  name: 'Approved symbol(s)'},
      {value: 'name',    name: 'Approved name contains'},
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'},
      {value: 'flybase', name: 'FlyBase ID(s)'}
    ],//Fruitfly
    4932:  [
      {value: 'symbol',  name: 'Approved symbol(s)'},
      {value: 'name',    name: 'Approved name contains'},
      {value: 'ensembl', name: 'Ensembl Gene ID(s)'},
      {value: 'egene',   name: 'NCBI Gene ID(s)'},
      {value: 'sgd',     name: 'SGD ID(s)'}
    ]//Yeast
  };

  var speciesResRules = {
    9598:  [0, 1,    3, 4, 5, 6, 7, 8, 9, 10],//Chimp
    9544:  [0, 1,    3, 4, 5, 6, 7, 8, 9, 10],//Macaque 
    10090: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],//Mouse
    10116: [0, 1,    3, 4, 5, 6, 7, 8, 9, 10],//Rat
    9615:  [0, 1,    3, 4, 5, 6, 7, 8, 9, 10],//Dog
    9796:  [0, 1,       4, 5, 6, 7, 8,    10],//Horse
    9913:  [0, 1,    3, 4, 5, 6,    8, 9, 10],//Cow
    9823:  [0, 1,       4, 5, 6,          10],//Pig
    13616: [0, 1,       4, 5, 6, 7, 8, 9, 10],//Opossum
    9258:  [0, 1,       4, 5, 6, 7, 8, 9, 10],//Platypus
    9031:  [0, 1,    3, 4, 5, 6, 7, 8, 9, 10],//Chicken
    28377: [0, 1,       4, 5, 6,          10],//Anole lizard
    8364:  [0, 1,    3, 4, 5, 6,       9, 10],//Xenopus
    7955:  [0, 1,    3, 4, 5, 6, 7, 8, 9, 10, 11],//Zebrafish
    6239:  [0, 1,    3, 4, 5, 6, 7, 8, 9, 10],//Nematode
    7227:  [0, 1,    3, 4, 5, 6, 7,    9, 10],//Fruitfly
    4932:  [0, 1,    3, 4, 5, 6, 7, 8, 9, 10]//Yeast
  };

  ctrl.queryTaxID = ctrl.querySpecies[0];
  //ctrl.queryType = {value: 'ensembl', name: 'Ensembl Gene ID(s)'};
  ctrl.queryType = ctrl.queryTypesArchive[ctrl.queryTaxID.value][0];
  ctrl.selectedAllComparitors = true;
  ctrl.selectedAllResources = true;
  ctrl.outputType = 'html';
  ctrl.queries = [];
  ctrl.tTaxIDs = ['all'];
  ctrl.ingnoreQtypeDefaults = false;

  ctrl.reportQueue = $queueFactory(6, true);
  ctrl.symbolQueue = $queueFactory(6, true);
  
  function submitReportQueue(params){
    ctrl.reportQueue.enqueue(function (params) {
      var thisDataSet = this; 
      return hcopResultService
              .getResult(params)
              .then(function(data){
                thisDataSet[params.query].data = data;
              })
              .catch(function(error){
                $exceptionHandler(error);
              });
    }, ctrl.dataset, [params]);
  }

  ctrl.send = function(){
    ctrl.dataset = {};
    //var sanitised = [];
    var counter = 0;
    var params;
    var symbols;
    for (var i = 0; i < ctrl.queries.length; i++) {
      if(ctrl.queries[i].match(/\*|%|_/)){
        if(ctrl.queryType.value === 'symbol'){
          symbols[ctrl.queries[i]] = {index: i, data: undefined};
          params = {
            query: ctrl.queries[i],
            qTaxID: ctrl.queryTaxID.value
          };
          ctrl.symbolQueue.enqueue(function (params) {
            
            return hcopResultService
                  .getSymbols(params)
                  .then(function(data){
                    for (var j = 0; j < data.length; j++) {
                      //data[j]
                      ctrl.dataset[data[j]] = {index: counter, data: undefined};
                      counter++;
                      var qparams = {
                        query:   data[j],
                        qType:   ctrl.queryType.value,
                        qTaxID:  ctrl.queryTaxID.value,
                        tTaxIDs: ctrl.tTaxIDs
                      };
                      submitReportQueue(qparams);
                    }
                  })
                  .catch(function(error){
                    $exceptionHandler(error);
                  });
          }, {}, [params]);
        }
        else {
          $log.info('Ignore: '+ctrl.queries[i]);
        }
      } else {
        ctrl.dataset[ctrl.queries[i]] = {index: counter, data: undefined};
        counter++;
        params = {
          query:   ctrl.queries[i],
          qType:   ctrl.queryType.value,
          qTaxID:  ctrl.queryTaxID.value,
          tTaxIDs: ctrl.tTaxIDs
        };
        submitReportQueue(params);
      }
    }
  };

  ctrl.toJSON = function(){
    var saver = new HCOPFileSaver(ctrl.dataset, ctrl.resources);
    saver.toJSON();
  };

  ctrl.toText = function(){
    var saver = new HCOPFileSaver(ctrl.dataset, ctrl.resources);
    saver.toText();
  };

  ctrl.onReciprocalSearch = function(qtype, query, species){
    ctrl.query = query;
    ctrl.queryTaxID = ctrl.querySpecies[species];

      
    var queryTypes = ctrl.queryTypesArchive[ctrl.queryTaxID.value];
    for (var i = 0; i < queryTypes.length; i++) {
      if(queryTypes[i].value === qtype){
        ctrl.queryType = queryTypes[i];
        break;
      }
    }
    ctrl.ingnoreQtypeDefaults = true;
    ctrl.splitQuery();
    ctrl.tTaxIDs = [9606];
    ctrl.send();
  };

  ctrl.splitQuery = function(){
    ctrl.queries = [];
    
    if(ctrl.query){
      angular.element('input[type=\'file\']').val(null);
      var queryStr = ctrl.query.replace(/^\s+|\s+$/gm,'');
      ctrl.queries = queryStr.replace( /,\s*|\s+/g, ' ' ).split( ' ' );
    }
  };

  ctrl.selectComparitorTaxIDs = function(){
    for (var i = 0; i < ctrl.comparitors.length; i++) {
      if(ctrl.comparitors[i].disabled === false){
        ctrl.comparitors[i].filter = true;
      }
    }
    ctrl.selectedAllComparitors = true;
  };

  ctrl.deselectComparitorTaxIDs = function(){
    for (var i = 0; i < ctrl.comparitors.length; i++) {
      if(ctrl.comparitors[i].disabled === false){
        ctrl.comparitors[i].filter = false;
      }
    }
    ctrl.selectedAllComparitors = false;
  };

  ctrl.selectResources = function(){
    for (var i = 0; i < ctrl.resources.length; i++) {
      if(ctrl.resources[i].disabled === false){
        ctrl.resources[i].filter = true;
      }
    }
    ctrl.selectedAllResources = true;
  };

  ctrl.deselectResources = function(){
    for (var i = 0; i < ctrl.resources.length; i++) {
      if(ctrl.resources[i].disabled === false){
        ctrl.resources[i].filter = false;
      }
    }
    ctrl.selectedAllResources = false;
  };

  ctrl.specDependentRes = function(){
    var queryTaxID = ctrl.queryTaxID.value;
    for(var i = 0; i < ctrl.resources.length; i++){
      ctrl.resources[i].filter = false;
      ctrl.resources[i].disabled = true;
    }
    if(queryTaxID === 9606){
      for (i = 0; i < ctrl.comparitors.length; i++) {
        if(ctrl.comparitors[i].filter === true){
          for (var j = 0; j < speciesResRules[ctrl.comparitors[i].value].length; j++) {
            ctrl.resources[speciesResRules[ctrl.comparitors[i].value][j]].filter = true;
            ctrl.resources[speciesResRules[ctrl.comparitors[i].value][j]].disabled = false;
          }
        } else {
          continue;
        }
      }
    }
    else {
      for (i = 0; i < speciesResRules[queryTaxID].length; i++) {
        ctrl.resources[speciesResRules[queryTaxID][i]].filter = true;
        ctrl.resources[speciesResRules[queryTaxID][i]].disabled = false;
      }
    }
  };

  $scope.$watch('ctrl.queryTaxID', function(newVal, oldVal){
    if(newVal.value === 9606){
      ctrl.comparitors = ctrl.querySpecies.slice();
      ctrl.comparitors.shift();
    } else {
      ctrl.comparitors = [
        ctrl.querySpecies[0]
      ];
    }
    ctrl.specDependentRes();
    if(! ctrl.ingnoreQtypeDefaults){
      ctrl.queryType = ctrl.queryTypesArchive[ctrl.queryTaxID.value][0];
      ctrl.ingnoreQtypeDefaults = false;
    }
    ctrl.queryTypes = ctrl.queryTypesArchive[ctrl.queryTaxID.value];
  });

  $scope.$watch('ctrl.comparitors', function(newVal, oldVal){
    ctrl.specDependentRes();
    
    ctrl.tTaxIDs = [];
    for (var i = 0; i < ctrl.comparitors.length; i++) {
      if(ctrl.comparitors[i].filter){
        ctrl.tTaxIDs.push(ctrl.comparitors[i].value);
      }
    }
  }, true);

  if(
    $location.search().q &&
    $location.search().qtype &&
    $location.search().qtax_id &&
    $location.search().ttax_id &&
    $location.search().submit
  ){
    var i;
    for (i = 0; i < ctrl.querySpecies.length; i++) {
      if(ctrl.querySpecies[i].value === parseInt($location.search().qtax_id)){
        ctrl.queryTaxID = ctrl.querySpecies[i];
        break;
      }
    }
    
    ctrl.query = $location.search().q;
    ctrl.splitQuery();
    ctrl.tTaxIDs = $location.search().ttax_id;
    if(ctrl.tTaxIDs.constructor !== Array){
      ctrl.tTaxIDs = [ctrl.tTaxIDs];
    }
    
    var qtypes = ctrl.queryTypesArchive[$location.search().qtax_id];
    
    for (i = 0; i < qtypes.length; i++) {
      if(qtypes[i].value === $location.search().qtype){
        ctrl.queryType = qtypes[i];
        break;
      }
    }
    
    ctrl.send();
  }
}