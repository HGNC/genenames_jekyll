/*global angular:false */

angular.module('hgnc.customDownloads')
       .controller('CustomDownloadsCtrl', DownloadFileCtrl);

DownloadFileCtrl.$inject = ['$log', '$location', 'formFields', 'customDownloadsService', 'NgTableParams'];

function DownloadFileCtrl($log, $location, formFields, customDownloadsService, NgTableParams){
  'use strict';
  var vm = this;
  
  vm.chromosomes = formFields.CHROMOSOMES.HUMAN;
  vm.statuses = formFields.STATUSES;
  vm.orderBy = formFields.ORDER_BY;
  vm.hgncAttributes = formFields.ATTRIBUTES.HGNC;
  vm.externalAttributes = formFields.ATTRIBUTES.EXTERNAL;
  vm.attrLookUp = {};
  for (var i = 0; i < formFields.ATTRIBUTES.HGNC.length; i++) {
    vm.attrLookUp[formFields.ATTRIBUTES.HGNC[i].value] = true;
  }
  for (var i = 0; i < formFields.ATTRIBUTES.EXTERNAL.length; i++) {
    vm.attrLookUp[formFields.ATTRIBUTES.EXTERNAL[i].value] = true;
  }  
  vm.output = formFields.OUTPUT;

  vm.tableParams = new NgTableParams({count: 10}, {dataset: vm.orderBy, counts: [5, 10, 20, 40]}); 

  vm.submit = function(){
    $log.info(vm.query);
  };

  vm.reset = function (){
    var uriParams = $location.search();
    var defaultParams = {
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
        Approved: '1',
        'Entry Withdrawn': '1'
      }
    };
    vm.query = parseURI(uriParams, defaultParams);
  };

  vm.reset();
}

function parseURI(params, query){
  if(! jQuery.isEmptyObject(params)){
    //attributes

    if(typeof params.col !== 'undefined'){
      if( typeof params.col === 'string' ) {
        params.col = [ params.col ];
      }
      for (var i = 0; i < params.col.length; i++) {  
        if(i === 0){
          query.attrs = {};
        }
        if(vm.attrLookUp[params.col[i]]){
          query.attrs[params.col[i]] = '1';
        }
      }
    }

    //status
    if(typeof params.status !== 'undefined'){
      if( typeof params.status === 'string' ) {
        params.status = [ params.status ];
      }
      for (var i = 0; i < params.status.length; i++) {
        params.status[i] = params.status[i].replace('%20', ' ');
        if(i === 0){
          query.status = {};
        }
        if(params.status[i] === 'Approved' || params.status[i] === 'Entry Withdrawn'){
          query.status[params.status[i]] = '1';
        }
      }
    }

    //chromosomes
    if(typeof params.chr !== 'undefined'){
      if( typeof params.chr === 'string' ) {
        params.chr = [ params.chr ];
      }
      for (var i = 0; i < params.chr.length; i++) {
        var patt = /^(\d+|X|Y|mito|reserved|XandY)$/;
        if(i === 0){
          query.chrs = {};
        }
        if(patt.test(params.chr[i])){
          query.chrs[params.chr[i]] = '1';
        }
      }
    }

    //where
    if(typeof params.where === 'string' ){
      query.where  = decodeURI(params.where);
    }

    //orderBy
    if(typeof params.order_by === 'string'){
      for (var i = 0; i < vm.orderBy.length; i++) {
        if(vm.orderBy[i].value === params.order_by){
          query.orderBy = vm.orderBy[i];
          break;
        }
      }
    }

    //output
    if(typeof params.format === 'string'){
      for (var i = 0; i < vm.output.length; i++) {
        if(vm.output[i].value === params.format){
          query.output = vm.output[i];
          break;
        }
      }
    }

    //limit
    if(typeof params.limit === 'string'){
      query.limit = parseInt(params.limit);
    }

    //prefix
    if(typeof params.hgnc_dbtag === 'string' && params.hgnc_dbtag === 'on'){
      query.prefix = '1';
    }

  }
  return query;
}