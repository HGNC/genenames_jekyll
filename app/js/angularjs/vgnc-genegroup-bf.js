import 'jquery';
import 'bootstrap';
import angular from 'angular';
import appConfig  from './config/app.config';
import './config/app.templates';
import './vgnc-components';
import './vgnc-genegroup';
import './../main';

require('./../../css/vgnc-genegroup-bf.css');

const requires = [
  'templates',
  'hgnc.components',
  'hgnc.genegroup'
];

window.app = angular.module('hgnc', requires);

angular.module('hgnc').config(appConfig);

angular.bootstrap(document, ['hgnc'], {
  strictDi: true
});