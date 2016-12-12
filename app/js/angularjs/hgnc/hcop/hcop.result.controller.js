angular
  .module('hgnc.hcop')
  .controller('ResultCtrl', ResultCtrl);
ResultCtrl.$inject = ['$scope', '$window', '$log'];
function ResultCtrl($scope, $window, $log){
  var ctrl = this;

  ctrl.panelOpen = typeof ctrl.defaultClosed === 'undefined' ? true : false;
  ctrl.togglePanel = function(){
    ctrl.panelOpen = ! ctrl.panelOpen;
  };

  ctrl.onReciprocalSearch = function(qtype, query, species){
    if(ctrl.page === 'hcop'){
      ctrl.reciprocalSearch({
        qtype:   qtype,
        query:   query,
        species: species 
      });
    } else {
      var ttaxId = species === 0 ? 'all' : 9606;
      $window.location.href = [
        '/tools/hcop/#!/?q=',
        query,
        '&qtype=',
        qtype,
        '&qtax_id=',
        order[species].taxId,
        '&ttax_id=',
        ttaxId,
        '&submit=submit'
      ].join('');
    }
  };

  var order = [
    {name: 'human',        taxId: 9606},
    {name: 'chimp',        taxId: 9598},
    {name: 'macaque',      taxId: 9544},
    {name: 'mouse',        taxId: 10090},
    {name: 'rat',          taxId: 10116},
    {name: 'dog',          taxId: 9615},
    {name: 'horse',        taxId: 9796},
    {name: 'cow',          taxId: 9913},
    {name: 'pig',          taxId: 9823},
    {name: 'opossum',      taxId: 13616},
    {name: 'platypus',     taxId: 9258},
    {name: 'chicken',      taxId: 9031},
    {name: 'anole_lizard', taxId: 28377},
    {name: 'xenopus',      taxId: 8364},
    {name: 'zebrafish',    taxId: 7955},
    {name: 'c_elegans',    taxId: 6239},
    {name: 'drosophila',   taxId: 7227},
    {name: 's_cerevisiae', taxId: 4932}
  ];

  ctrl.taxIdsToImg = {
    4932:  '/img/species-4932-thumbnail.png',
    6239:  '/img/species-6239-thumbnail.png',
    7227:  '/img/species-7227-thumbnail.png',
    7955:  '/img/species-7955-thumbnail.png',
    9031:  '/img/species-9031-thumbnail.png',
    9258:  '/img/species-9258-thumbnail.png',
    9544:  '/img/species-9544-thumbnail.png',
    9598:  '/img/species-9598-thumbnail.png',
    9606:  '/img/species-9606-thumbnail.png',
    9615:  '/img/species-9615-thumbnail.png',
    9796:  '/img/species-9796-thumbnail.png',
    9823:  '/img/species-9823-thumbnail.png',
    9913:  '/img/species-9913-thumbnail.png',
    10090: '/img/species-10090-thumbnail.png',
    10116: '/img/species-10116-thumbnail.png',
    13616: '/img/species-13616-thumbnail.png',
    28377: '/img/species-28377-thumbnail.png',
    8364:  '/img/species-8364-thumbnail.png'
  };

  ctrl.$onChanges = function (changesObj) {
    var resToKeep = {};
    var i;
    if(ctrl.resources){
      for (i = 0; i < ctrl.resources.length; i++) {
        if(ctrl.resources[i].filter){
          resToKeep[ctrl.resources[i].name] = true;
        }
      }
    }
    
    var predictions = [];
    for (i = 0; i < order.length; i++) {
      var species = order[i].name;
      if(ctrl.hcop.predictions[species]){
        if( Object.keys(resToKeep).length){
          var speciesPredictions = [];
          while(ctrl.hcop.predictions[species].length){
            var speciesPred = ctrl.hcop.predictions[species].shift();
            var evids = [];
            while(speciesPred.evidence.length){
              var speciesPredRes = speciesPred.evidence.shift();
              if(resToKeep[speciesPredRes.source]){
                evids.push(speciesPredRes);
              }
            }
            if(evids.length){
              speciesPred.evidence = evids;
              speciesPredictions.push(speciesPred);
            }
          }
          if(speciesPredictions.length){
            ctrl.hcop.predictions[species] = speciesPredictions;
          }
        }
        if(ctrl.hcop.predictions[species].length){
          predictions.push(ctrl.hcop.predictions[species]);
        }
      }
    }
    ctrl.hcop.predictions = predictions;
  };
}