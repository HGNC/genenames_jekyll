/* globals ARecogSelfCtrl */
angular.module('hgnc.html').component('aRecogSelf',{
  template: [
    '<span ng-bind="$ctrl.bind" ng-if="$ctrl.self"></span>',
    '<a ng-href="{{$ctrl.href}}" ng-bind="$ctrl.bind" ng-if="! $ctrl.self && ! $ctrl.external"></a>',
    '<a ng-href="{{$ctrl.href}}" ng-bind="$ctrl.bind" external-to-tab ng-if="! $ctrl.self && $ctrl.external"></a>'
  ].join(''),
  bindings: {
    href: '<',
    bind: '<'
  },
  controller: ARecogSelfCtrl
});