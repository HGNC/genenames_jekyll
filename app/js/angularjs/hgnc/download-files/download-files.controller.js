/*global angular:false */

angular.module('hgnc.downloadFiles')
       .controller('DownloadFileCtrl', DownloadFileCtrl);

DownloadFileCtrl.$inject = ['$scope', '$window', '$log', 'geneSymbolStats', '$exceptionHandler'];

function DownloadFileCtrl($scope, $window, $log, geneSymbolStats, $exceptionHandler){
  'use strict';
  var vm = this;
  vm.chr = 'all';

  vm.updateStats = function(){

  	vm.nonAltLociFile = 'non_alt_loci_set';
  	vm.altLociFile = 'alternative_loci_set';
  	if(vm.chr !== 'all'){
  		vm.nonAltLociFile = 'non_alt_loci_set_chr_'+vm.chr;
  		vm.altLociFile = 'alternative_loci_chr_'+vm.chr;
    }
  	vm.statTitle = '';
    if(/^\d+$|^[XY]{1}$/.test(vm.chr)){
      vm.statTitle = 'for chromosome '+vm.chr;
    } else if(/^MT$/.test(vm.chr)) {
      vm.statTitle = 'for the mitochodria';
    }

  	geneSymbolStats.getReferenceStats(vm.chr)
                .then(function(data){
                  vm.referenceStats = data;
                  if (! vm.referenceStats) {
                    throw 'No results found!';
                  }
                  for ( var i = 0; i < vm.referenceStats.groups.length; i++){
                  	var groupFile = vm.referenceStats.groups[i].group.replace(/ /g, '_');
                  	if(vm.chr === 'all'){
                  		vm.referenceStats.groups[i].file = groupFile;
                  	} else {
                  		vm.referenceStats.groups[i].file = groupFile+'_chr_'+vm.chr;
                  	}
                  	for (var j = 0; j < vm.referenceStats.groups[i].types.length; j++) {
                  		var typeFile = vm.referenceStats.groups[i].types[j].type.replace(/,? /g, '_');
                  		if(vm.chr === 'all'){
                  			vm.referenceStats.groups[i].types[j].file = typeFile;
                  		} else{
                  			vm.referenceStats.groups[i].types[j].file = typeFile+'_chr_'+vm.chr;
                  		}
                  	}
                  }
                })
                .catch(function(error){
                  $exceptionHandler(error);
                  $window.alert('Failed: ' + error);
                });

  geneSymbolStats.getAltLociStats(vm.chr)
                .then(function(data){
                  vm.altLociStats = data;
                  if (! vm.altLociStats) {
                    throw 'No results found!';
                  }
                  for ( var i = 0; i < vm.altLociStats.groups.length; i++){
                  	var groupFile = vm.altLociStats.groups[i].group.replace(/ /g, '_');
                  	if(vm.chr === 'all'){
                  		vm.altLociStats.groups[i].file = groupFile+'_alt_loci';
                  	} else {
                  		vm.altLociStats.groups[i].file = groupFile+'_alt_loci_chr_'+vm.chr;
                  	}
                  	for (var j = 0; j < vm.altLociStats.groups[i].types.length; j++) {
                  		var typeFile = vm.altLociStats.groups[i].types[j].type.replace(/,? /g, '_');
                  		if(vm.chr === 'all'){
                  			vm.altLociStats.groups[i].types[j].file = typeFile+'_alt_loci';
                  		} else{
                  			vm.altLociStats.groups[i].types[j].file = typeFile+'_alt_loci_chr_'+vm.chr;
                  		}
                  	}
                  }
                })
                .catch(function(error){
                  $exceptionHandler(error);
                  $window.alert('Failed: ' + error);
                });
  };

  vm.updateStats();
}