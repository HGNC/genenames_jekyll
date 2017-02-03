import angular from 'angular';
import 'jquery';
import 'bootstrap';
import './../main';
import appConfig  from './config/app.config';
import './config/app.templates';
import './components';
import './hcop';

require('./../../css/hcop-bf.css');

const requires = [
  'templates',
  'hgnc.components',
  'hgnc.hcop'
];

window.app = angular.module('hgnc', requires);

angular.module('hgnc').config(appConfig);

angular.bootstrap(document, ['hgnc'], {
  strictDi: true
});