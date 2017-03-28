import jQuery from 'jquery';
import MockMapper from './hgnc-gene-family-mapper-mock.js';
import GFMap from './hgnc-gene-family-mapper.js';

describe('GFMap', () => {
  let gfMap, mock;
  beforeEach(() => {
    jQuery(document.body).append('<div id="family-hag"></div>');
    mock = new MockMapper();
    gfMap = new GFMap('family-hag', mock.userSettings, 654);
  });

  it('should exist', () => expect(gfMap).toBeDefined());

  describe('.constructor()', () => {
    it('should store jQuery', () => expect(gfMap._jQuery).toBeDefined());

    it('should have the correct div ID', () => expect(gfMap.id).toBe('family-hag'));
    
    it('should have the correct set ID', () => expect(gfMap.setID).toBe(654));
    
    it('should have the correct settings', () => {
      for (var property in mock.userSettings) {
        if (mock.userSettings.hasOwnProperty(property)) {
          if(property !== 'targetSubjectID' && property !== 'containerID'){
            expect(gfMap.settings[property]).toEqual(mock.userSettings[property]);
          }
        }
      }
    });

    it('should have qTip within jQuery', () => expect(gfMap._jQuery.fn.qtip).toBeDefined());

    it('should have the correct qtip settings', () => expect(gfMap._jQuery.fn.qtip.styles.hgnc).toEqual(mock.qtipSettings));
  });

  describe('.draw()', () => {
    
    beforeEach(() => {
      spyOn(gfMap._jQuery, 'getJSON').and.returnValue(mock.data);
      spyOn(gfMap._jQuery.fn, 'spinner').and.callThrough();
      gfMap.draw();
    });

    it('should exist', () => expect(gfMap.draw).toBeDefined());

    it('should add a spinner', () => expect(gfMap._jQuery.fn.spinner).toHaveBeenCalled());

    it('should call getJSON', () => expect(gfMap._jQuery.getJSON).toHaveBeenCalled());

    it('should create the map', () => expect(gfMap._jQuery('svg').length).toBeTruthy());

  });
  
});