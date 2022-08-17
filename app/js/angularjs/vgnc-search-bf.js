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
  'vgnc.components',
  'vgnc.services',
  'vgnc.search'
];

window.app = angular.module('vgnc', requires);

angular.module('vgnc').config(appConfig);

angular.bootstrap(document, ['vgnc'], {
  strictDi: true
});
