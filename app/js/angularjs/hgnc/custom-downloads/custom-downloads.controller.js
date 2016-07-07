/*global angular:false */

angular.module('hgnc.customDownloads')
       .controller('CustomDownloadsCtrl', DownloadFileCtrl);

DownloadFileCtrl.$inject = ['$log', 'customDownloadsService'];

function DownloadFileCtrl($log, customDownloadsService){
  'use strict';
  var vm = this;
  $log.info('Hello');
}