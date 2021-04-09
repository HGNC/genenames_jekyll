import SymbolReport from './symbol-report.service';

function srConfig($stateProvider, $urlRouterProvider){
  'ngInject';

  const indexState = {
    name: 'root',
    url: '/',
    component: 'srIndex'
  };

  const reportState = {
    name: 'report',
    url: '/hgnc_id/:hgncId',
    component: 'sReport',
    resolve: {
      response: ['$transition$', 'SymbolReport', ($transition$, SymbolReport) => SymbolReport.getReport($transition$.params().hgncId)]
    }
  };

  const errorState = {
    name: 'error',
    url: '/error/:error',
    component: 'srError',
    params: {
        error: null
    }
  };
  $stateProvider
  .state('root', indexState)
  .state('report', reportState)
  .state('error', errorState);
  $urlRouterProvider.otherwise('/');
}

export default srConfig;
