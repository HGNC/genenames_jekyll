/*global angular:false */

angular.module('hgnc.customDownloads')
       .controller('CustomDownloadsCtrl', DownloadFileCtrl);

DownloadFileCtrl.$inject = ['$log', 'formFields', 'customDownloadsService'];

function DownloadFileCtrl($log, formFields, customDownloadsService){
  'use strict';
  var vm = this;
  vm.chromosomes = formFields.CHROMOSOMES.HUMAN;
  vm.statuses = formFields.STATUSES;
  vm.orderBy = formFields.ATTRIBUTES.HGNC.slice(0);
  for (var i = 0; i < formFields.ATTRIBUTES.EXTERNAL.length; i++) {
    var name = formFields.ATTRIBUTES.EXTERNAL[i].name + ' (supplied by ' + formFields.ATTRIBUTES.EXTERNAL[i].source + ')';
    vm.orderBy.push({name: name, value: formFields.ATTRIBUTES.EXTERNAL[i].value});
  }
  vm.hgncAttributes = formFields.ATTRIBUTES.HGNC;
  vm.externalAttributes = formFields.ATTRIBUTES.EXTERNAL;

  vm.query = {
    orderBy: vm.orderBy[1]
  };
}