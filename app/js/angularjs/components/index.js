import angular from 'angular';
import 'angular-ui-bootstrap';


const requires = ['ui.bootstrap'];
let compMod = angular.module('hgnc.components', requires);

import SearchBar from './search-bar/search-bar.component';
compMod.component('searchBar', SearchBar);

import Footer from './footer/footer.component';
compMod.component('hgncFooter', Footer);

import showErrorsConfig from './form-validate/show-errors-config.provider';
compMod.provider('showErrorsConfig', showErrorsConfig);

import ShowErrors from './form-validate/show-errors.directive';
compMod.directive('showErrors', ShowErrors);

import ARecogSelf from './anchors/a-recog-self.component';
compMod.component('aRecogSelf', ARecogSelf);

import ExternalToTab from './anchors/a-external-to-tab.directive';
compMod.directive('externalToTab', ExternalToTab);

import NgAnchor from './anchors/ng-anchor-link.directive';
compMod.directive('ngAnchor', NgAnchor);

import VStore from './variable-store.directive';
compMod.directive('vstore', VStore);

import FileRead from './file-read.directive';
compMod.directive('readFile', FileRead);

import Modal from './modal/modal.service';
compMod.service('Modal', Modal);

import HelpModal from './help-modal/help-modal.service';
compMod.service('HelpModal', HelpModal);

export default compMod;