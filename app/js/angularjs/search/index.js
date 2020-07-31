import angular from "angular";

import "@uirouter/angularjs";

import "angular-spinner";
import "./../services";
import "./../filters";

let searchModule = angular.module("hgnc.search", [
  "ui.router",
  "angularSpinner",
  "hgnc.services",
  "hgnc.filters",
]);

import searchConfig from "./search.config";
angular.module("hgnc.search").config(searchConfig);

import Search from "./search.service";
angular.module("hgnc.search").service("Search", Search);

//import SearchCtrl from './search.controller';
//angular.module('hgnc.search').controller('SearchCtrl', SearchCtrl);

import SearchAll from "./search-all/all.component";
angular.module("hgnc.search").component("searchAll", SearchAll);

import SearchGene from "./search-gene/gene.component";
angular.module("hgnc.search").component("searchGene", SearchGene);

import SearchSite from "./search-site/site.component";
angular.module("hgnc.search").component("searchSite", SearchSite);

import SearchGroup from "./search-group/group.component";
angular.module("hgnc.search").component("searchGroup", SearchGroup);

import AppliedFacets from "./applied-facets/applied-facets.component";
angular.module("hgnc.search").component("appliedFacets", AppliedFacets);

import FilterControl from "./filter-control/filter-control.component";
angular.module("hgnc.search").component("filterControl", FilterControl);

import ItemsPerPage from "./items-per-page/items-per-page.component";
angular.module("hgnc.search").component("itemsPerPage", ItemsPerPage);

import StatusFacets from "./gene-facets/status-facets/status-facets.component";
angular.module("hgnc.search").component("statusFacets", StatusFacets);

import LocusGroupFacets from "./gene-facets/locus-group-facets/locus-group-facets.component";
angular.module("hgnc.search").component("locusGroupFacets", LocusGroupFacets);

import TagFacets from "./gene-facets/tag-facets/tag-facets.component";
angular.module("hgnc.search").component("tagFacets", TagFacets);

import NotFound from "./not-found/not-found.component";
angular.module("hgnc.search").component("notFound", NotFound);

import PageFacets from "./page-facets/page-facets.component";
angular.module("hgnc.search").component("pageFacets", PageFacets);

import Paginator from "./paginator/paginator.component";
angular.module("hgnc.search").component("searchPaginator", Paginator);

import Results from "./results/results.component";
angular.module("hgnc.search").component("searchResults", Results);

export default searchModule;
