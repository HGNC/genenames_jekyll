import angular from 'angular';
import '@uirouter/angularjs';

import './../pubmedalizer';

import 'ng-table';
import 'ng-table-export';
import 'angular-spinner';

// Mount on window for testing 'hgnc.familyMap'
const gfModule = angular.module('hgnc.genefamily', [
  'ui.router', 'ngTable', 'ngTableExport', 'angularSpinner',
  'hgnc.pubmedalizer'
]);

import Genefamily from './genefamily.service';
angular.module('hgnc.genefamily').service('Genefamily', Genefamily);

import GFIndex from './gf-index/index.component';
angular.module('hgnc.genefamily').component('gfIndex', GFIndex);

import GFReport from './report/report.component';
angular.module('hgnc.genefamily').component('gfReport', GFReport);

import GFError from './error/error.component';
angular.module('hgnc.genefamily').component('gfError', GFError);

import gfConfig from './genefamily.config';
angular.module('hgnc.genefamily').config(gfConfig);

angular.module('hgnc.genefamily').run(function($transitions, $trace) {
  'ngInject';
  
  $transitions.onError({ }, function(trans) {
    const err = trans.error();
    const errorState = trans.router.stateService.get('error');
    errorState.data = {error: err};
    const hello = trans.router.stateService.go(errorState);
    return hello;
  });

});

import GenesInNode from './report/genes-in-node/genes-in-node.component';
angular.module('hgnc.genefamily').component('genesInNode', GenesInNode);

import GenesInBranch from './report/genes-in-branch/genes-in-branch.component';
angular.module('hgnc.genefamily').component('genesInBranch', GenesInBranch);

import PfamDomDraw from './report/pfam-dom-draw/pfam-dom-draw.component';
angular.module('hgnc.genefamily').component('domDraw', PfamDomDraw);

import Hag from './report/hag/hag.component';
angular.module('hgnc.genefamily').component('hagMap', Hag);


export default gfModule;