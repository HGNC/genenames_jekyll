import angular from 'angular';
import 'angular-route';
import 'angular-spinner';
import './../services';
import './../filters';


let searchModule = angular.module('hgnc.search', [
  'ngRoute',
  'angularSpinner',
  'hgnc.services',
  'hgnc.filters'
]);

import searchConfig from './search.config';
angular.module('hgnc.search').config(searchConfig);

import Search from './search.service';
angular.module('hgnc.search').service('Search', Search);

import SearchCtrl from './search.controller';
angular.module('hgnc.search').controller('SearchCtrl', SearchCtrl);

import AppliedFacets from './applied-facets/applied-facets.component';
angular.module('hgnc.search').component('appliedFacets', AppliedFacets);

import FilterControl from './filter-control/filter-control.component';
angular.module('hgnc.search').component('filterControl', FilterControl);

import ItemsPerPage from './items-per-page/items-per-page.component';
angular.module('hgnc.search').component('itemsPerPage', ItemsPerPage);

import LocusGroupFacets from './locus-group-facets/locus-group-facets.component';
angular.module('hgnc.search').component('locusGroupFacets', LocusGroupFacets);

import NotFound from './not-found/not-found.component';
angular.module('hgnc.search').component('notFound', NotFound);

import PageFacets from './page-facets/page-facets.component';
angular.module('hgnc.search').component('pageFacets', PageFacets);

import Paginator from './paginator/paginator.component';
angular.module('hgnc.search').component('searchPaginator', Paginator);

import Results from './results/results.component';
angular.module('hgnc.search').component('searchResults', Results);

export default searchModule;