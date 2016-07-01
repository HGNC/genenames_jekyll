/* globals ARecogSelfCtrl */
angular.module('hgnc.html').component('aRecogSelf',{
  template: [
    '<span ng-bind="$ctrl.bind" ng-if="$ctrl.self"></span>',
    '<a href="{{$ctrl.href}}" ng-bind="$ctrl.bind" ng-if="! $ctrl.self && ! $ctrl.external"></a>',
    '<a href="{{$ctrl.href}}" ng-bind="$ctrl.bind" external-to-tab ng-if="! $ctrl.self && $ctrl.external"></a>'
  ].join(''),
  bindings: {
    href: '<',
    bind: '<'
  },
  controller: ARecogSelfCtrl
});