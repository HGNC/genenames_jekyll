import 'jquery';
import 'bootstrap';
import angular from 'angular';
import appConfig  from './config/app.config';
import './config/app.templates';
import './vgnc-components';
import './services';
import './vgnc-search';
import './../main';

require('./../../css/vgnc-search-bf.css');

const requires = [
  'templates',
  'hgnc.components',
  'hgnc.services',
  'hgnc.search'
];

window.app = angular.module('hgnc', requires);

angular.module('hgnc').config(appConfig);

angular.bootstrap(document, ['hgnc'], {
  strictDi: true
});
