import angular from 'angular';

import '@uirouter/angularjs';

import 'angular-spinner';
import './../services';
import './../filters';


let searchModule = angular.module('hgnc.search', [
  'ui.router',
  'angularSpinner',
  'hgnc.services',
  'hgnc.filters'
]);

import searchConfig from './../search/search.config';
angular.module('hgnc.search').config(searchConfig);

import Search from './search.service';
angular.module('hgnc.search').service('Search', Search);

import SearchAll from './search-all/all.component';
angular.module('hgnc.search').component('searchAll', SearchAll);

import SearchGene from './search-gene/gene.component';
angular.module('hgnc.search').component('searchGene', SearchGene);

import SearchGroup from './search-group/group.component';
angular.module('hgnc.search').component('searchGroup', SearchGroup);

import AppliedFacets from './applied-facets/applied-facets.component';
angular.module('hgnc.search').component('appliedFacets', AppliedFacets);

import FilterControl from './../search/filter-control/filter-control.component';
angular.module('hgnc.search').component('filterControl', FilterControl);

import ItemsPerPage from './../search/items-per-page/items-per-page.component';
angular.module('hgnc.search').component('itemsPerPage', ItemsPerPage);

import SpeciesFacets from './species-facets/species-facets.component';
angular.module('hgnc.search').component('speciesFacets', SpeciesFacets);

import StatusFacets from './../search/gene-facets/status-facets/status-facets.component';
angular.module('hgnc.search').component('statusFacets', StatusFacets);

import LocusGroupFacets from './facets/locus-group-facets/locus-group-facets.component';
angular.module('hgnc.search').component('locusGroupFacets', LocusGroupFacets);

import NotFound from './../search/not-found/not-found.component';
angular.module('hgnc.search').component('notFound', NotFound);

import PageFacets from './../search/page-facets/page-facets.component';
angular.module('hgnc.search').component('pageFacets', PageFacets);

import Paginator from './../search/paginator/paginator.component';
angular.module('hgnc.search').component('searchPaginator', Paginator);

import Results from './results/results.component';
angular.module('hgnc.search').component('searchResults', Results);

export default searchModule;
