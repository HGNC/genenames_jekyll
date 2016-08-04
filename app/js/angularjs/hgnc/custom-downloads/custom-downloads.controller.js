/*global angular:false */

angular.module('hgnc.customDownloads')
       .controller('CustomDownloadsCtrl', CustomDownloadsCtrl);

CustomDownloadsCtrl.$inject = ['$log', '$location', '$window', 'formFields', 'NgTableParams', 'modal', 'helpModal'];

function CustomDownloadsCtrl($log, $location, $window, formFields, NgTableParams, modal, helpModal){
  'use strict';
  var vm = this;
  vm.chromosomes = formFields.CHROMOSOMES.HUMAN;
  vm.statuses = formFields.STATUSES;
  vm.orderBy = formFields.ORDER_BY;
  vm.hgncAttributes = formFields.ATTRIBUTES.HGNC;
  vm.externalAttributes = formFields.ATTRIBUTES.EXTERNAL;
  vm.attrLookUp = {};
  vm.attrTable = [];
  for (var i = 0; i < formFields.ATTRIBUTES.HGNC.length; i++) {
    vm.attrLookUp[formFields.ATTRIBUTES.HGNC[i].value] = true;
    vm.attrTable.push(formFields.ATTRIBUTES.HGNC[i]);
  }
  for (i = 0; i < formFields.ATTRIBUTES.EXTERNAL.length; i++) {
    vm.attrLookUp[formFields.ATTRIBUTES.EXTERNAL[i].value] = true;
    vm.attrTable.push({
      name:  formFields.ATTRIBUTES.EXTERNAL[i].name,
      value: formFields.ATTRIBUTES.EXTERNAL[i].value
    });
  }
  vm.output = formFields.OUTPUT;

  vm.tableParams = new NgTableParams({count: 10}, {dataset: vm.attrTable, counts: [5, 10, 20, 40]}); 
  vm.openHelp = helpModal.open;

  vm.submit = function(){
    if(jQuery.isEmptyObject(vm.query.attrs)){
      modal.open({content: 'Cannot submit without any column data attributes.', title: 'Error'});
    } else {
      var patt = /^Make URL/;
      if(patt.test(vm.query.output)){
        var url = createURI(vm.query);
        modal.open({
          title: 'URL for your query',
          content: '<a href="http://www.genenames.org'+url+'">http://www.genenames.org'+url+'</a>'
        });
      } else {
        $window.location.href = (createURI(vm.query));
      }
    }
    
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
    vm.query = parseURI(uriParams, defaultParams, vm, $log);
    if(vm.query.submit === '1'){
      vm.submit();
    }
  };

  vm.hgncAttrsToggleText = 'Select all';
  vm.toggleHGNCAttrs = function (){
    var i;
    if (vm.hgncAttrsToggleText !== 'Select all'){
      for (i = 0; i < formFields.ATTRIBUTES.HGNC.length; i++) {
        if(vm.query.attrs[formFields.ATTRIBUTES.HGNC[i].value]){
          delete vm.query.attrs[formFields.ATTRIBUTES.HGNC[i].value];
        }
      }
      vm.hgncAttrsToggleText = 'Select all';
    } else {
      for (i = 0; i < formFields.ATTRIBUTES.HGNC.length; i++) {
        vm.query.attrs[formFields.ATTRIBUTES.HGNC[i].value] = '1';
      }
      vm.hgncAttrsToggleText = 'Deselect all';
    }
  };

  vm.extAttrsToggleText = 'Select all';
  vm.toggleExtAttrs = function (){
    var i;
    if (vm.extAttrsToggleText !== 'Select all'){
      for (i = 0; i < formFields.ATTRIBUTES.EXTERNAL.length; i++) {
        if(vm.query.attrs[formFields.ATTRIBUTES.EXTERNAL[i].value]){
          delete vm.query.attrs[formFields.ATTRIBUTES.EXTERNAL[i].value];
        }
      }
      vm.extAttrsToggleText = 'Select all';
    } else {
      for (i = 0; i < formFields.ATTRIBUTES.EXTERNAL.length; i++) {
        vm.query.attrs[formFields.ATTRIBUTES.EXTERNAL[i].value] = '1';
      }
      vm.extAttrsToggleText = 'Deselect all';
    }
  };
  vm.reset();
}

function createURI(query){
  var rootPath = '/cgi-bin/download/custom?';
  var cols = [];
  var key;
  for (key in query.attrs){
    if(query.attrs.hasOwnProperty(key)) {
      cols.push('col='+key);
    }
  }
  rootPath = rootPath.concat(cols.join('&'));

  var statuses = [];
  for (key in query.status){
    if(query.status.hasOwnProperty(key)) {
      statuses.push('status='+encodeURI(key));
    }
  }
  if(statuses.length){
    rootPath = rootPath.concat('&', statuses.join('&'));
  }
  
  var chrs = [];
  for (key in query.chrs){
    if(query.chrs.hasOwnProperty(key)) {
      chrs.push('chr='+key);
    }
  }
  if(chrs.length){
    rootPath = rootPath.concat('&', chrs.join('&'));
  }
  
  if(query.prefix){
    rootPath = rootPath.concat('&hgnc_dbtag=on');
  }

  if(query.limit){
    rootPath = rootPath.concat('&limit=', query.limit);
  }

  if(query.orderBy){
    rootPath = rootPath.concat('&order_by=', query.orderBy.value);
  }

  if(query.output){
    var patt = /JSON$/;
    if(patt.test(query.output)){
      rootPath = rootPath.concat('&format=json');
    } else {
      rootPath = rootPath.concat('&format=text');
    }
  }

  if(query.where){
    rootPath = rootPath.concat('&where=', encodeURI(query.where));
  }

  rootPath = rootPath.concat('&submit=submit');

  return rootPath;
}

function parseURI(params, query, vm, $log){
  if(! jQuery.isEmptyObject(params)){
    var i;
    //attributes
    if(typeof params.col !== 'undefined'){
      if( typeof params.col === 'string' ) {
        params.col = [ params.col ];
      }
      for (i = 0; i < params.col.length; i++) {  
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
      for (i = 0; i < params.status.length; i++) {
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
      for (i = 0; i < params.chr.length; i++) {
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
      query.where  = params.where;
    }

    //orderBy
    if(typeof params.order_by === 'string'){
      for (i = 0; i < vm.orderBy.length; i++) {
        if(vm.orderBy[i].value === params.order_by){
          query.orderBy = vm.orderBy[i];
          break;
        }
      }
    }

    //output
    if(typeof params.format === 'string'){
      for (i = 0; i < vm.output.length; i++) {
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

    //submit
    if(typeof params.submit === 'string'){
      query.submit = '1';
    }
  }
  return query;
}