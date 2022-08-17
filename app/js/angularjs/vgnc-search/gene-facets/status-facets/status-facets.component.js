import GeneFacetsCtrl from './../gene-facets.controller';

const StatusFacets = {
  templateUrl: 'vgnc-search/gene-facets/status-facets/status-facets.html',
  bindings: {
    facets: '<',
    start: '<',
    rows: '<',
    query: '<',
    filters: '<'
  },
  controller: GeneFacetsCtrl
};
  
export default StatusFacets;