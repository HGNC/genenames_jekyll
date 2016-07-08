/*global angular:false */

angular.module('hgnc.customDownloads')
       .controller('CustomDownloadsCtrl', DownloadFileCtrl);

DownloadFileCtrl.$inject = ['$log', 'formFields', 'customDownloadsService', 'NgTableParams'];

function DownloadFileCtrl($log, formFields, customDownloadsService, NgTableParams){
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
  vm.output = formFields.OUTPUT;

  vm.tableParams = new NgTableParams({count: 10}, {dataset: vm.orderBy, counts: [5, 10, 20, 40]});

  vm.submit = function(){
    $log.info(vm.query);
  };
  vm.reset = function (){
    vm.query = {
      orderBy: vm.orderBy[1],
      output: vm.output[0],
      attrs: {
        gd_hgnc_id: '1',
        gd_app_sym: '1',
        gd_app_name: '1',
        gd_status: '1',
        gd_prev_sym: '1',
        gd_aliases: '1',
        gd_pub_chrom_map: '1',
        gd_pub_acc_ids: '1',
        gd_pub_refseq_ids: '1'
      },
      prefix: '1',
      status: {
        approved: '1',
        withdrawn: '1'
      }
    };
  };

  vm.reset();
}