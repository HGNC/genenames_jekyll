import FacetsCtrl from './..//facets/facets.controller';

const SpeciesFacets = {
	templateUrl: 'vgnc-search/species-facets/species-facets.html',
	bindings: {
		facets: '<',
		start: '<',
		rows: '<',
		query: '<',
    filters: '<',
    url: '<'
	},
  controller: FacetsCtrl
};

export default SpeciesFacets;