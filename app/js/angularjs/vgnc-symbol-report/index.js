import angular from 'angular';
import '@uirouter/angularjs';
import 'file-saver';
import 'angular-file-saver';

import './../pubmedalizer';

import 'angular-spinner';
import './../hcop';

const symbolReportMod = angular.module('hgnc.symbolReport', [
  'ui.router', 'angularSpinner', 'ngFileSaver',
  'hgnc.pubmedalizer', 'hgnc.hcop'
]);

import SymbolReport from './symbol-report.service';
angular.module('hgnc.symbolReport').service('SymbolReport', SymbolReport);

import SymbolReportCtrl from './../symbol-report/symbol-report.controller';
angular.module('hgnc.symbolReport').controller('SymbolReportCtrl', SymbolReportCtrl);

import HGNCDataPanel from './report/vgnc-data-panel/vgnc-data-panel.component';
angular.module('hgnc.symbolReport').component('hgncDataPanel', HGNCDataPanel);

import ExtResPanel from './../symbol-report/report/external-resources/external-resources-panel.component';
angular.module('hgnc.symbolReport').component('extResPanelBody', ExtResPanel);

import GenePanel from './../symbol-report/report/external-resources/gene-panel/gene-panel.component';
angular.module('hgnc.symbolReport').component('genePanel', GenePanel);

import NucleotidePanel from './../symbol-report/report/external-resources/nucleotide-panel/nucleotide-panel.component';
angular.module('hgnc.symbolReport').component('nucleotidePanel', NucleotidePanel);

//import OtherResPanel from './../symbol-report/report/external-resources/other-res-panel/other-res-panel.component';
//angular.module('hgnc.symbolReport').component('otherResPanel', OtherResPanel);

import ProteinPanel from './../symbol-report/report/external-resources/protein-panel/protein-panel.component';
angular.module('hgnc.symbolReport').component('proteinPanel', ProteinPanel);

import ReferencePanel from './../symbol-report/report/external-resources/reference-panel/reference-panel.component';
angular.module('hgnc.symbolReport').component('referencePanel', ReferencePanel);

import SpecialistPanel from './../symbol-report/report/external-resources/specialist-panel/specialist-panel.component';
angular.module('hgnc.symbolReport').component('specialistPanel', SpecialistPanel);

import HomologPanel from './../symbol-report/report/external-resources/homolog-panel/homolog-panel.component';
angular.module('hgnc.symbolReport').component('homologPanel', HomologPanel);

//import ClinicalPanel from './../symbol-report/report/external-resources/clinical-panel/clinical-panel.component';
//angular.module('hgnc.symbolReport').component('clinicalPanel', ClinicalPanel);

import HGNCCurated from './../symbol-report/report/hgnc-curated/hgnc-curated.component';
angular.module('hgnc.symbolReport').component('curated', HGNCCurated);

import HGNCTag from './../symbol-report/report/hgnc-tag/hgnc-tag.component';
angular.module('hgnc.symbolReport').component('tag', HGNCTag);

export default symbolReportMod;