import 'jquery';
import 'bootstrap';
import angular from 'angular';
import appConfig  from './config/app.config';
import './config/app.templates';
import './vgnc-components';
import './vgnc-symbol-report';
import './../main';

require('./../../css/vgnc-symbol-report-bf.css');

const requires = [
  'templates',
  'hgnc.components',
  'hgnc.symbolReport'
];

window.app = angular.module('hgnc', requires);

angular.module('hgnc').config(appConfig);

angular.bootstrap(document, ['hgnc'], {
  strictDi: true
});