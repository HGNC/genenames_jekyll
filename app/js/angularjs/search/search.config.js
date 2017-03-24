function config($stateProvider, $urlRouterProvider){
    'ngInject';
    
    const indexState = {
        name: 'index',
        url: '/',
        component: 'searchAll'
    };

    const allState = {
        name: 'all',
        url: '/all',
        component: 'searchAll'
    };

    const geneState = {
        name: 'gene',
        url: '/genes',
        component: 'searchGene'
    };

    const familyState = {
        name: 'family',
        url: '/families',
        component: 'searchFamily'
    };

    const siteState = {
        name: 'site',
        url: '/site',
        component: 'searchSite'
    };
    
    $stateProvider
        .state('all',    allState)
        .state('index',  indexState)
        .state('gene',   geneState)
        .state('family', familyState)
        .state('site',   siteState);
    $urlRouterProvider.otherwise('/');
}

export default config;