import angular from 'angular';
import 'angular-mocks';
import './../config/app.templates';
import './../components';
import ExtResCtrl from './report/external-resources/external-resources.controller';
import './index.js';

const jasmine = window.jasmine;

describe('SymbolReport', () => {

  beforeEach(angular.mock.module('templates'));
  beforeEach(angular.mock.module('hgnc.symbolReport'));

  describe('symbol-report.service', () => {
    let Service, $httpBackend, $q, $http;
    beforeEach(angular.mock.inject((SymbolReport, $injector) => {
      Service = SymbolReport;
      $httpBackend = $injector.get('$httpBackend');
      $q = $injector.get('$q');
      $http = $injector.get('$http');
    }));

    afterEach(() => {
      $httpBackend.verifyNoOutstandingRequest();
      $httpBackend.verifyNoOutstandingExpectation();
    });

    it('should exist', () => expect(Service).toBeDefined());
    describe('.constructor()', () => {
      it('should have a $q', () => expect(Service._$q).toBeDefined());
      it('should have a $http', () => expect(Service._$http).toBeDefined());
      it('should have a $location', () => expect(Service._$location).toBeDefined());
    });

    describe('getReport', () => {
      let requestHandler, param;
      beforeEach(() => {
        param = 'id=HGNC:1097';
        requestHandler = $httpBackend.whenGET(`/cgi-bin/gene/symbol-report?${param}`);
        requestHandler.respond(200, {
          external_resources: {
            references: [
              {
                source: "HGNC",
                type: "PubMed",
                id: "2284096"
              },
              {
                source: "HGNC",
                type: "PubMed",
                id: "1565476"
              }
            ]
          }
        });
        spyOn(Service._$http, 'get').and.callThrough();
      });
      it('should call symbol-report API with correct URL', () => {
        Service.getReport(param);
        expect(Service._$http.get).toHaveBeenCalledWith(`/cgi-bin/gene/symbol-report?${param}`);
        $httpBackend.flush();
      });
      it('should get the symbol report result', () => {
        Service.getReport(param).then((res) => {
          expect(res).toEqual({
            external_resources: {
              references: {
                pubmed_ids: '2284096,1565476'
              }
            }
          });
        });
        $httpBackend.flush();
      });
    });

    describe('getParam', () => {
      it('should create the correct url for an ID query', () => {
        Service._$location = {path: () => '#!/hgnc_id/HGNC:1097'};
        expect(Service.getParam()).toBe('id=HGNC:1097');
      });
      it('should create the correct url for a symbol query', () => {
        Service._$location = {path: () => '#!/symbol/BRAF'};
        expect(Service.getParam()).toBe('symbol=BRAF');
      });
    });

    describe('getHCOP', () => {
      let requestHandler, hgncID;
      beforeEach(() => {
        hgncID = '1097';
        spyOn(Service._$http, 'get').and.callThrough();
        requestHandler = $httpBackend.whenGET(`/cgi-bin/orthologs/hcop?q_type=hgnc&q=${hgncID}&q_tax_id=9606&t_tax_id=all`);
        requestHandler.respond(200, 'OK');
        
      });
      it('should call HCOP API with correct URL', () => {
        Service.getHCOP(hgncID);
        expect(Service._$http.get).toHaveBeenCalledWith(`/cgi-bin/orthologs/hcop?q_type=hgnc&q=${hgncID}&q_tax_id=9606&t_tax_id=all`);
        $httpBackend.flush();
      });
      it('should get HCOP result', () => {
        Service.getHCOP(hgncID).then((res) => {
          expect(res).toBe('OK');
        });
        $httpBackend.flush();
      });
    });
  });

  describe('symbol-report.controller', () => {
    let $controller, ctrl, $scope, $q;
    
    beforeEach(angular.mock.inject(($injector) => {
      $controller = $injector.get('$controller');
      $q = $injector.get('$q');
      $scope = $injector.get('$rootScope').$new();
    }));

    beforeEach(function() {
      ctrl = $controller('SymbolReportCtrl', { $scope: $scope });
    });

    it('should exist', () => expect(ctrl).toBeDefined());
    describe('.constructor()', () => {
      it('should have a SymbolReport service', () => expect(ctrl._SymbolReport.constructor.name).toBe('SymbolReport'));
      it('should have a $window', () => expect(ctrl._$window.constructor.name).toBe('Window'));
      it('should have a $exceptionHandler', () => expect(ctrl._$exceptionHandler).toBeDefined());

      it('should have a headTitle variable', () => expect(ctrl.headTitle).toBe('Gene symbol report | HUGO Gene Nomenclature Committee'));
      it('should have a data variable', () => expect(ctrl.data).toBeUndefined());
      it('should have a spin variable', () => expect(ctrl.spin).toBe(true));
      it('should have a hgncID variable', () => expect(ctrl.hgncID).toBe(0));

      describe('on $locationChangeSuccess', () => {
        beforeEach(() => {
          const deferred = $q.defer();
          deferred.resolve({
            symbol: 'wibble'
          });
          spyOn(ctrl._SymbolReport, 'getParam').and.returnValue('id=1097');
          spyOn(ctrl._SymbolReport, 'getReport').and.returnValue(deferred.promise);
          $scope.$broadcast('$locationChangeSuccess');
          $scope.$digest();
        });
        
        it('should call SymbolReport.getParam()', () => expect(ctrl._SymbolReport.getParam).toHaveBeenCalled());
        it('should call SymbolReport.getReport()', () => expect(ctrl._SymbolReport.getReport).toHaveBeenCalled());
        it('should set spin to false', () => expect(ctrl.spin).toBe(false));
        it('should set data', () => expect(ctrl.data).toEqual({symbol: 'wibble'}));
        it('should set headTitle', () => expect(ctrl.headTitle).toBe('wibble gene symbol report | HUGO Gene Nomenclature Committee'));

      });

    });

    describe('.getHCOP', () => {
      beforeEach(() => {
        const deferred = $q.defer();
        deferred.resolve('OK');
        spyOn(ctrl._SymbolReport, 'getHCOP').and.returnValue(deferred.promise);
        ctrl.getHCOP(1096);
        $scope.$digest();
      });
      it('should call SymbolReport.getHCOP', () => expect(ctrl._SymbolReport.getHCOP).toHaveBeenCalledWith(1096));
      it('should set HGNC ID', () => expect(ctrl.hgncID).toBe(1096));
      it('should set spin to false', () => expect(ctrl.spin).toBe(false));
      it('should set hcopData', () => expect(ctrl.hcopData).toBe('OK'));
    });
  });

  describe('report components', () => {
    
    describe('hgnc-curated.component', () => {
      describe('controller', () => {
        let $componentController, $rootScope, $compile, ctrl;
        beforeEach(angular.mock.inject(($injector) => {
          $componentController = $injector.get('$componentController');
          $rootScope = $injector.get('$rootScope');
          $compile = $injector.get('$compile');
        }));

        beforeEach(() => {
          ctrl = $componentController('curated');
        });

        it('should exists', () => expect(ctrl).toBeDefined());
        
        describe('.constructor()', () => {
          it('should set tooltipPlacement', () => expect(ctrl.tooltipPlacement).toBe('bottom-left'));
          it('should have a source', () => expect(ctrl.source).toBeUndefined());
          it('should have tooltip text', () => expect(ctrl.tooltipText).toBe("Manually curated by a member of the HGNC and is not derived from the resource in question."));
          it('should have a show variable', () => expect(ctrl.show).toBe(true));
          it('should have a different tooltip text if VGNC', () => {
            const newCtrl = $componentController('curated', null, {
              source: 'VGNC'
            });
            expect(ctrl.tooltipPlacement).toBe('bottom-left');
            expect(newCtrl.source).toBe('VGNC');
            expect(newCtrl.tooltipText).toBe('Manually curated by a member of the HGNC and is not derived from the resource in question.')
          });
        });

      });

      describe('component', () => {
        let $scope, $compile;
        beforeEach(angular.mock.inject(($injector) => {
          $scope = $injector.get('$rootScope').$new();
          $compile = $injector.get('$compile');
        }));

        it('should create the component', () => {
          const element = $compile(angular.element(`<curated source="'HGNC'"></curated>`))($scope);
          $scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });
    });

    describe('hgnc-data-panel.component', () => {
      
      beforeEach(angular.mock.module('hgnc.components'));
      
      describe('controller', () => {
        let $componentController, $rootScope, $compile, ctrl;
        beforeEach(angular.mock.inject(($injector) => {
          $componentController = $injector.get('$componentController');
          $rootScope = $injector.get('$rootScope');
          $compile = $injector.get('$compile');
        }));

        beforeEach(() => {
          const bindings = {hgncData: {
            symbol: 'WBL',
            name: 'Wibble',
            locus_type: 'wibble',
            hgnc_id: '1',
            prev_symbols: ['a', 'b', 'c', 'd', 'e'],
            prev_names: ['a', 'b', 'c', 'd', 'e'],
            alias_symbols: ['A'],
            alias_names:  ['a', 'b', 'c', 'd', 'e'],
            chromosome_location: 'H',
            families: [{id: 1, name: 'a'}, {id: 2, name: 'b'}]
          }};
          ctrl = $componentController('hgncDataPanel', null, bindings);
        });

        it('should exists', () => expect(ctrl).toBeDefined());

        describe('.constructor()', () => {
          
          it('should have a HelpModal service', () => expect(ctrl._HelpModal.constructor.name).toBe('HelpModal'));
          it('should have data as an empty array', () => expect(ctrl.data).toEqual([]));
          it('should have altSymbolMultiCol set', () => expect(ctrl.altSymbolMultiCol).toEqual({
            'Previous symbols': false,
            'Alias symbols': false
          }));
          it('should have hgncSections set', () => expect(ctrl.hgncSections).toEqual([
            ['symbol',              'Approved symbol',      'app_sym'],
            ['name',                'Approved name',        'app_name'],
            ['locus_type',          'Locus type',           'locus_type'],
            ['hgnc_id',             'HGNC ID',              'hgnc_id'],
            ['prev_symbols',        'Previous symbols',     'prev_syms'],
            ['prev_names',          'Previous names',       'prev_names'],
            ['alias_symbols',       'Alias symbols',        'alias_syms'],
            ['alias_names',         'Alias names',          'alias_names'],
            ['chromosome_location', 'Chromosomal location', 'chromosome_location'],
            ['families',            'Gene families',        'gene_fam']
          ]));

          it('should parse hgncData and produce data variable when $onInit', () => {
            ctrl.$onInit();
            expect(ctrl.data).toEqual([
              {label: 'Approved symbol', helpURL: '/help/symbol-report/index.html#app_sym', values: ['WBL']},
              {label: 'Approved name', helpURL: '/help/symbol-report/index.html#app_name', values: ['Wibble']},
              {label: 'Locus type', helpURL: '/help/symbol-report/index.html#locus_type', values: ['wibble']},
              {label: 'HGNC ID', helpURL: '/help/symbol-report/index.html#hgnc_id', values: ['1']},
              {label: 'Previous symbols', helpURL: '/help/symbol-report/index.html#prev_syms', values: ['a', 'b', 'c', 'd', 'e']},
              {label: 'Previous names', helpURL: '/help/symbol-report/index.html#prev_names', values: ['a', 'b', 'c', 'd', 'e']},
              {label: 'Alias symbols', helpURL: '/help/symbol-report/index.html#alias_syms', values: ['A']},
              {label: 'Alias names', helpURL: '/help/symbol-report/index.html#alias_names', values: ['a', 'b', 'c', 'd', 'e']},
              {label: 'Chromosomal location', helpURL: '/help/symbol-report/index.html#chromosome_location', values: ['H']},
              {label: 'Gene families', helpURL: '/help/symbol-report/index.html#gene_fam', values: [{id: 1, name: 'a'}, {id: 2, name: 'b'}]}
            ]);
          });
        });

        describe('.openHelp()', () => {
          beforeEach(() => {
            spyOn(ctrl._HelpModal, 'open');
            ctrl.openHelp({});
          });
          it('should ask to open a help modal', () => expect(ctrl._HelpModal.open).toHaveBeenCalled());
        });

        describe('.arryLen()', () => {
          it('should find the length of an array', () => expect(ctrl.arryLen([1, 2, 3])).toBe(3));
        });
      });

      describe('component', () => {
        let $scope, $compile;
        beforeEach(angular.mock.inject(($injector) => {
          $scope = $injector.get('$rootScope').$new();
          $compile = $injector.get('$compile');
        }));

        it('should create the component', () => {
          const element = $compile(angular.element(`<hgnc-data-panel></hgnc-data-panel>`))($scope);
          $scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });
    });

    describe('external-resources', () => {
      beforeEach(angular.mock.module('hgnc.components'));
    
      describe('external_resources-panel.component', () => {
        describe('controller', () => {
          let $componentController, $rootScope, $compile, ctrl;
          beforeEach(angular.mock.inject(($injector) => {
            $componentController = $injector.get('$componentController');
            $rootScope = $injector.get('$rootScope');
            $compile = $injector.get('$compile');
          }));

          beforeEach(() => {
            const bindings = {
              sections: []
            };
            ctrl = $componentController('extResPanelBody', null, bindings);
          });

          it('should exists', () => expect(ctrl).toBeDefined());

          describe('.constructor', () => {
            it('should have a listOpen object', () => expect(ctrl.listOpen).toBeDefined());
          });
          describe('.toggleList', () => {
            beforeEach(() => ctrl.toggleList('wibble'));
            it('should toggle a value in listOpen', () => expect(ctrl.listOpen.wibble).toBe(true));
          });
        });

        describe('component', () => {
          let $scope, $compile;
          beforeEach(angular.mock.inject(($injector) => {
            $scope = $injector.get('$rootScope').$new();
            $compile = $injector.get('$compile');
            $scope.testData = [{}];
          }));

          it('should create the component', () => {
            const element = $compile(angular.element('<ext-res-panel-body sections="testData"></ext-res-panel-body>'))($scope);
            $scope.$digest();
            expect(element.children()[0]).toBeDefined();
          });
        });
      });
      
      describe('external_resources.controller', () => {
        let $componentController, $rootScope, $compile, ctrl;
          beforeEach(angular.mock.inject(($injector) => {
            $componentController = $injector.get('$componentController');
            $rootScope = $injector.get('$rootScope');
            $compile = $injector.get('$compile');
          }));

          beforeEach(() => {
            ctrl = $componentController('genePanel');
          });

        it('should exist', () => expect(ctrl).toBeDefined());
        
        describe('.constructor()', () => {
          it('should have a HelpModal', () => expect(ctrl._HelpModal.constructor.name).toBe('HelpModal'));
          it('should have panelOpen set to true', () => expect(ctrl.panelOpen).toBe(true));
          it('should have listOpen set as an empty object', () => expect(ctrl.listOpen).toEqual({}));
        });

        describe('.openHelp()', () => {
          beforeEach(() => {
            spyOn(ctrl._HelpModal, 'open');
            ctrl.openHelp({});
          });
          it('should call HelpModal.open()', () => expect(ctrl._HelpModal.open).toHaveBeenCalled());
        });

        describe('.togglePanel()', () => {
          beforeEach(() => ctrl.togglePanel());
          it('should toggle the panelOpen boolean', () => expect(ctrl.panelOpen).toBe(false));
        });

        describe('.toggleList()', () => {
          beforeEach(() => ctrl.toggleList(0));
          it('should toggle the panelOpen boolean', () => expect(ctrl.listOpen[0]).toBe(true));
        });

        describe('.numKeys()', () => {
          it('should count the number of keys in an object', () => expect(ctrl.numKeys({a: 1})).toBe(1));
        });
      });
      
      describe('clinical-panel.component', () => {
        let $scope, $compile;
        beforeEach(angular.mock.inject(($injector) => {
          $scope = $injector.get('$rootScope').$new();
          $compile = $injector.get('$compile');
        }));

        it('should create the component', () => {
          $scope.testData = [1, 2, 3];
          const element = $compile(angular.element('<clinical-panel clinical-data="testData"></clinical-panel>'))($scope);
          $scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });
      describe('gene-panel.component', () => {
        let $scope, $compile;
        beforeEach(angular.mock.inject(($injector) => {
          $scope = $injector.get('$rootScope').$new();
          $compile = $injector.get('$compile');
        }));

        it('should create the component', () => {
          $scope.testData = [1, 2, 3];
          const element = $compile(angular.element('<gene-panel gene-data="testData"></gene-panel>'))($scope);
          $scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });
      describe('homolog-panel.component', () => {
        let $scope, $compile;
        beforeEach(angular.mock.inject(($injector) => {
          $scope = $injector.get('$rootScope').$new();
          $compile = $injector.get('$compile');
        }));

        it('should create the component', () => {
          $scope.testData = [1, 2, 3];
          const element = $compile(angular.element('<homolog-panel homolog-data="testData"></homolog-panel>'))($scope);
          $scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });
      describe('nucleotide-panel.component', () => {
        let $scope, $compile;
        beforeEach(angular.mock.inject(($injector) => {
          $scope = $injector.get('$rootScope').$new();
          $compile = $injector.get('$compile');
        }));

        it('should create the component', () => {
          $scope.testData = [1, 2, 3];
          const element = $compile(angular.element('<nucleotide-panel nucleotide-data="testData"></nucleotide-panel>'))($scope);
          $scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });
      describe('other-res-panel.component', () => {
        let $scope, $compile;
        beforeEach(angular.mock.inject(($injector) => {
          $scope = $injector.get('$rootScope').$new();
          $compile = $injector.get('$compile');
        }));

        it('should create the component', () => {
          $scope.testData = [1, 2, 3];
          const element = $compile(angular.element('<other-res-panel other-res-data="testData"></other-res-panel>'))($scope);
          $scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });
      describe('protein-panel.component', () => {
        let $scope, $compile;
        beforeEach(angular.mock.inject(($injector) => {
          $scope = $injector.get('$rootScope').$new();
          $compile = $injector.get('$compile');
        }));

        it('should create the component', () => {
          $scope.testData = [1, 2, 3];
          const element = $compile(angular.element('<protein-panel protein-data="testData"></protein-panel>'))($scope);
          $scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });
      describe('reference-panel.component', () => {
        let $scope, $compile;
        beforeEach(angular.mock.inject(($injector) => {
          $scope = $injector.get('$rootScope').$new();
          $compile = $injector.get('$compile');
        }));

        it('should create the component', () => {
          $scope.testData = [1, 2, 3];
          const element = $compile(angular.element('<reference-panel reference-data="testData"></reference-panel>'))($scope);
          $scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });
      describe('specialist-panel.component', () => {
       let $scope, $compile;
        beforeEach(angular.mock.inject(($injector) => {
          $scope = $injector.get('$rootScope').$new();
          $compile = $injector.get('$compile');
        }));

        it('should create the component', () => {
          $scope.specialists = [1, 2, 3];
          const element = $compile(angular.element(`<specialist-panel specialist-data="specialists"></specialist-panel>`))($scope);
          $scope.$digest();
          expect(element.children()[0]).toBeDefined();
        });
      });
    });
  });
});