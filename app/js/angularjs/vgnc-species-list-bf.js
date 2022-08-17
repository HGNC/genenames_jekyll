import 'jquery';
import 'bootstrap';
import './../main';
import angular from 'angular';
import appConfig  from './config/app.config';
import './config/app.templates';
import './vgnc-components';
import './vgnc-species-list';


require('./../../css/vgnc-species-list-bf.css');

const requires = [
  'templates',
  'vgnc.components',
  'vgnc.speciesList'
];

window.app = angular.module('vgnc', requires);

angular.module('vgnc').config(appConfig);

angular.bootstrap(document, ['vgnc'], {
  strictDi: true
});