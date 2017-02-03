import angular from 'angular';

let servModule = angular.module('hgnc.services', []);

import Location from './location.service';
angular.module('hgnc.services').service('Location', Location);

export default servModule;