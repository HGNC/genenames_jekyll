import Genefamily from './genefamily.service';

function gfConfig($stateProvider, $urlRouterProvider){
    'ngInject';
    
    const indexState = {
        name: 'root',
        url: '/',
        component: 'gfIndex',
        resolve: {
            response: (Genefamily) => Genefamily.getFamilyIndex()
        }
    };

    const reportState = {
        name: 'report',
        url: '/set/:familyId',
        component: 'gfReport',
        resolve: {
            response: ($transition$, Genefamily) => Genefamily.getFamily($transition$.params().familyId)
        }
    };

    const errorState = {
        name: 'error',
        url: '/error/:error',
        component: 'gfError',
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

export default gfConfig;