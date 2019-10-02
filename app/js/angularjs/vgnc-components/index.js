import angular from 'angular';
import 'angular-ui-bootstrap';


const requires = ['ui.bootstrap'];
let compMod = angular.module('hgnc.components', requires);

import SearchBar from './../components/search-bar/search-bar.component';
compMod.component('searchBar', SearchBar);

import Footer from './footer/footer.component';
compMod.component('hgncFooter', Footer);

import ARecogSelf from './../components/anchors/a-recog-self.component';
compMod.component('aRecogSelf', ARecogSelf);

import ExternalToTab from './../components/anchors/a-external-to-tab.directive';
compMod.directive('externalToTab', ExternalToTab);

import NgAnchor from './../components/anchors/ng-anchor-link.directive';
compMod.directive('ngAnchor', NgAnchor);

import VStore from './../components/variable-store.directive';
compMod.directive('vstore', VStore);

import ModalCtrl from './../components/modal/modal.controller';
compMod.controller('ModalCtrl', ModalCtrl);

import Modal from './../components/modal/modal.service';
compMod.service('Modal', Modal);

import HelpModalCtrl from './../components/help-modal/help-modal.controller';
compMod.controller('HelpModalCtrl', HelpModalCtrl);

import HelpModal from './../components/help-modal/help-modal.service';
compMod.service('HelpModal', HelpModal);

import GetDBLastUpdated from './db-last-updated/db-last-updated.service';
compMod.service('GetDBLastUpdated', GetDBLastUpdated);

import DBLastUpdated from './db-last-updated/db-last-updated.component';
compMod.component('dbLastUpdated', DBLastUpdated);


export default compMod;