import angular from 'angular';
import $ from 'jquery';
import 'angular-mocks';
import './../../config/app.templates';
import '../index.js';

describe('Search bar component', () => {
  beforeEach(angular.mock.module('templates'));
  beforeEach(angular.mock.module('hgnc.components'));
  describe('Controller', () => {
    let $componentController, $rootScope, $location, $compile, scope, ctrl;
    
    beforeEach(angular.mock.inject((_$componentController_, _$rootScope_, _$location_, _$compile_) => {
      $componentController = _$componentController_;
      $rootScope = _$rootScope_;
      $location = _$location_;
      $compile = _$compile_;
    }));
    
    beforeEach(() => {
      scope = $rootScope.$new();
      ctrl = $componentController('searchBar', {$scope: scope});
      scope.vm = ctrl;
    });

    it('should set up the controller correctly', () => {
      expect(ctrl._$scope).toBeDefined();
      expect(ctrl._$window).toBeDefined();
      expect(ctrl.query).toBeDefined();
      expect(ctrl.rowOptions).toEqual([
        {value: 'all',      name: 'Search all'},
        {value: 'genes',    name: 'Gene reports'},
        {value: 'families', name: 'Family reports'},
        {value: 'site',     name: 'Other pages'}
      ]);
      expect(ctrl.selectedRowOption).toEqual({value: 'all', name: 'Search all'});
    });

    it('should be watching the location (/site)', () => {
      spyOn($location, 'absUrl').and.returnValue('/tools/search');
      spyOn($location, 'path').and.returnValue('/site');
      scope.$digest();
      expect(ctrl.selectedRowOption).toEqual({value: 'site', name: 'Other pages'});
    });

    it('should be watching the location (/)', () => {
      spyOn($location, 'absUrl').and.returnValue('/tools/search');
      spyOn($location, 'path').and.returnValue('/');
      scope.$digest();
      expect(ctrl.selectedRowOption).toEqual({value: 'all', name: 'Search all'});
    });

    it('should be watching the location (/all)', () => {
      spyOn($location, 'absUrl').and.returnValue('/tools/search');
      spyOn($location, 'path').and.returnValue('/all');
      scope.$digest();
      expect(ctrl.selectedRowOption).toEqual({value: 'all', name: 'Search all'});
    });

    it('should be watching the location (/genes)', () => {
      spyOn($location, 'absUrl').and.returnValue('/tools/search');
      spyOn($location, 'path').and.returnValue('/genes');
      scope.$digest();
      expect(ctrl.selectedRowOption).toEqual({value: 'genes', name: 'Gene reports'});
    });

    it('should be watching the location (/families)', () => {
      spyOn($location, 'absUrl').and.returnValue('/tools/search');
      spyOn($location, 'path').and.returnValue('/families');
      scope.$digest();
      expect(ctrl.selectedRowOption).toEqual({value: 'families', name: 'Family reports'});
    });

    describe('.search()', () => {

      beforeEach(() => {
        ctrl._$window = {
          location: {
            href: ''
          }
        };
      });

      it('should be able to search all', () => {
        ctrl.search({value: 'all'}, 'TEST');
        expect(ctrl._$window.location.href).toBe('/tools/search/#!/all?query=TEST');
      });

      it('should be able to search genes', () => {
        ctrl.search({value: 'genes'}, 'TEST');
        expect(ctrl._$window.location.href).toBe('/tools/search/#!/genes?query=TEST');
      });

      it('should be able to search families', () => {
        ctrl.search({value: 'families'}, 'TEST');
        expect(ctrl._$window.location.href).toBe('/tools/search/#!/families?query=TEST');
      });

      it('should be able to search site', () => {
        ctrl.search({value: 'site'}, 'TEST');
        expect(ctrl._$window.location.href).toBe('/tools/search/#!/site?query=TEST');
      });
    });

    describe('.keypressSearch()', () => {
      it('should active a search if keypress = enter', () => {
        spyOn(ctrl, 'search');
        const e = $.Event('keypress');
        e.which = 13;
        ctrl.keypressSearch(e, {value: 'all'}, 'TEST');
        expect(ctrl.search).toHaveBeenCalled();
      });
    });
  });

  describe('Component', () => {
    let element, scope, compile;
    
    beforeEach(angular.mock.inject((_$rootScope_, _$compile_) => {
      scope = _$rootScope_.$new();
      compile = _$compile_;
      element = compile(angular.element('<search-bar></search-bar>'))(scope);
    }));

    it('should become a search bar', () => {
      scope.$digest();
      const template = ['<search-bar class="ng-scope ng-isolate-scope">',
                          '<div class="input-group">',
                            '<div class="input-group-btn styled-select">',
                              '<select class="ng-pristine ng-untouched ng-valid ng-not-empty"',
                                      'name="search_type"',
                                      'ng-options="option.name for option in vm.rowOptions track by option.value"',
                                      'ng-model="vm.selectedRowOption"',
                                      'ng-change="vm.updateRows(vm.selectedRowOption)">',
                                '<option selected="selected" value="all" label="Search all">Search all</option>',
                                '<option value="genes" label="Gene reports">Gene reports</option>',
                                '<option value="families" label="Family reports">Family reports</option>',
                                '<option value="site" label="Other pages">Other pages</option>',
                              '</select>',
                            '</div>',
                            '<input class="form-control ng-pristine ng-untouched ng-valid ng-empty"',
                                  'name="query"',
                                  'ng-model="vm.query"',
                                  'placeholder="Search symbols, keywords or IDs"',
                                  'ng-keypress="vm.keypressSearch($event, vm.selectedRowOption, vm.query)"',
                                  'type="text">',
                            '<div class="input-group-btn search">',
                              '<button class="btn btn-default"',
                                      'name="submit"',
                                      'ng-click="vm.search(vm.selectedRowOption, vm.query)">',
                                '<span class="glyphicon glyphicon-search" aria-hidden="true"></span>',
                              '</button>',
                            '</div>',
                          '</div>',
                        '</search-bar>'].join('');
      const exp = template.replace(/\s+/g, '');
      const obs = element[0].outerHTML.replace(/\s+/g, '');
      expect(obs).toEqual(exp);
    });
  });
});