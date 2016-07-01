/* globals CuratedCtrl */
angular
  .module('hgnc.symbolReport')
  .component('curated',{
    template: [
      '<span class="label label-default hgnc-curated"',
        'ng-if="$ctrl.show"',
        'data-toggle="tooltip"',
        'uib-tooltip="{{$ctrl.tooltipText}}"',
        'tooltip-placement="{{$ctrl.tooltipPlacement}}">',
          '<i class="fa fa-tag"></i> Curated',
      '</span>'
    ].join(''),
    bindings: {
      tooltipPlacement: '@',
      tooltipText: '@',
      source: '<'
    },
    controller: CuratedCtrl
  });