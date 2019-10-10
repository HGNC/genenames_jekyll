import 'jquery';
import 'bootstrap';
import './../main';
import angular from 'angular';
import appConfig  from './config/app.config';
import './config/app.templates';
import './vgnc-components';
import './vgnc-specialist-advisors';


require('./../../css/vgnc-specialist-advisors-bf.css');

const requires = [
  'templates',
  'hgnc.components',
  'hgnc.specialistAdvisors'
];

window.app = angular.module('hgnc', requires);

angular.module('hgnc').config(appConfig);

angular.bootstrap(document, ['hgnc'], {
  strictDi: true
});