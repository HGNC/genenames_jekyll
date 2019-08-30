import angular from 'angular';
import '@uirouter/angularjs';
import 'file-saver';
import 'angular-file-saver';
import 'angular-sanitize';
import 'ng-showdown';
import './../pubmedalizer';

import 'angular-spinner';
import './../hcop';

const symbolReportMod = angular.module('hgnc.symbolReport', [
  'ui.router',
  'angularSpinner',
  'ngFileSaver',
  'ngSanitize',
  'ng-showdown',
  'hgnc.pubmedalizer',
  'hgnc.hcop'
]);

import SymbolReport from './symbol-report.service';
angular.module('hgnc.symbolReport').service('SymbolReport', SymbolReport);

import SymbolReportCtrl from './symbol-report.controller';
angular
  .module('hgnc.symbolReport')
  .controller('SymbolReportCtrl', SymbolReportCtrl);

import HGNCDataPanel from './report/hgnc-data-panel/hgnc-data-panel.component';
angular.module('hgnc.symbolReport').component('hgncDataPanel', HGNCDataPanel);

import ExtResPanel from './report/external-resources/external-resources-panel.component';
angular.module('hgnc.symbolReport').component('extResPanelBody', ExtResPanel);

import GenePanel from './report/external-resources/gene-panel/gene-panel.component';
angular.module('hgnc.symbolReport').component('genePanel', GenePanel);

import NucleotidePanel from './report/external-resources/nucleotide-panel/nucleotide-panel.component';
angular
  .module('hgnc.symbolReport')
  .component('nucleotidePanel', NucleotidePanel);

import OtherResPanel from './report/external-resources/other-res-panel/other-res-panel.component';
angular.module('hgnc.symbolReport').component('otherResPanel', OtherResPanel);

import ProteinPanel from './report/external-resources/protein-panel/protein-panel.component';
angular.module('hgnc.symbolReport').component('proteinPanel', ProteinPanel);

import ReferencePanel from './report/external-resources/reference-panel/reference-panel.component';
angular.module('hgnc.symbolReport').component('referencePanel', ReferencePanel);

import SpecialistPanel from './report/external-resources/specialist-panel/specialist-panel.component';
angular
  .module('hgnc.symbolReport')
  .component('specialistPanel', SpecialistPanel);

import HomologPanel from './report/external-resources/homolog-panel/homolog-panel.component';
angular.module('hgnc.symbolReport').component('homologPanel', HomologPanel);

import ClinicalPanel from './report/external-resources/clinical-panel/clinical-panel.component';
angular.module('hgnc.symbolReport').component('clinicalPanel', ClinicalPanel);

import HGNCCurated from './report/hgnc-curated/hgnc-curated.component';
angular.module('hgnc.symbolReport').component('curated', HGNCCurated);

import HGNCTag from './report/hgnc-tag/hgnc-tag.component';
angular.module('hgnc.symbolReport').component('tag', HGNCTag);

export default symbolReportMod;
