angular
  .module('hgnc.symbolReport')
  .controller('CuratedCtrl', CuratedCtrl);

function CuratedCtrl(){
  var ctrl = this;
  ctrl.tooltipPlacement = 'bottom-left';
  ctrl.tooltipText = 'Manually curated by a member of the HGNC and is not derived from the resource in question.';
  ctrl.show = true;
  
  if(ctrl.source){
    ctrl.show = ctrl.source === 'HGNC' ? true : false;
  } 
}