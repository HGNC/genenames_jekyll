import jQuery from 'jquery';
import MockIHAG from './iHAG-mock.js';
import IHAG from './iHAG.js';

describe('IHAG', () => {
  let iHAG, mock;
  beforeEach(() => {
    jQuery(document.body).append('<div id="family-hag"></div>');
    mock = new MockIHAG();
    iHAG = new IHAG(mock.data, mock.userSettings);
  });
  
  it('should exist', () => expect(iHAG).toBeDefined());
  describe('.constructor()', () => {
    it('should have data', () => expect(iHAG.data).toEqual(mock.data));
    it('should have settings', () => expect(iHAG.settings).toEqual(mock.settings));
    it('should create a Raphael object', () => expect(iHAG.paper.constructor.name).toBe('R'));
    it('should create correct canvas', () => expect(iHAG.paper.canvas.outerHTML).toEqual(mock.constructorCanvas));
    it('should define Raphael.fn.createPath()', () => expect(iHAG.paper.createPath).toBeDefined());
    it('should define Raphael.fn.connection()', () => expect(iHAG.paper.connection).toBeDefined());
    it('should define Raphael.fn.reconnection()', () => expect(iHAG.paper.reconnection).toBeDefined());
    it('should define Raphael.fn.redrawPath()', () => expect(iHAG.paper.redrawPath).toBeDefined());
  });

  describe('._wrapString()', () => {
    it('should create a wrapped string', () => expect(iHAG._wrapString('Mitogen-activated protein kinase cascade', 18)).toBe("Mitogen-activated protein\nkinase cascade"));
  });

  describe('._centric()', () => {
    let levels;
    beforeEach(() => {
      const text = iHAG.paper.text(10, 10, 'wibble');
      const rec = iHAG.paper.rect(10, 10, 10, 10, 2);
      levels = [[{rec: rec, text: text}]];
      iHAG._centric(levels, '100');
    });
    it('should exist',() => expect(iHAG._centric).toBeDefined());
    it('should change rec y value',  () => expect(levels[0][0].rec.attrs.y).toBe(45));
    it('should change text y value', () => expect(levels[0][0].text.attrs.y).toBe(45));
  });

  describe('.draw()', () => {
    beforeEach(() => {
      spyOn(iHAG, '_wrapString').and.callThrough();
      spyOn(iHAG.paper, 'text').and.callThrough();
      spyOn(iHAG.paper, 'rect').and.callThrough();
      spyOn(iHAG.paper, 'setSize').and.callThrough();
      spyOn(iHAG.paper, 'setViewBox').and.callThrough();
      spyOn(iHAG.paper.canvas, 'setAttribute').and.callThrough();
      spyOn(iHAG, '_centric').and.callThrough();
      spyOn(iHAG.paper, 'connection').and.callThrough();
      iHAG.draw();
    });
    it('should exist',() => expect(iHAG.draw).toBeDefined());
    it('should call ._wrapString()',() => expect(iHAG._wrapString).toHaveBeenCalled());
    it('should call .paper.text()',() => expect(iHAG.paper.text).toHaveBeenCalled());
    it('should call .paper.rect()',() => expect(iHAG.paper.rect).toHaveBeenCalled());
    it('should call .paper.setSize()',() => expect(iHAG.paper.setSize).toHaveBeenCalled());
    it('should call .paper.setViewBox()',() => expect(iHAG.paper.setViewBox).toHaveBeenCalled());
    it('should call .paper.canvas.setAttribute()',() => expect(iHAG.paper.canvas.setAttribute).toHaveBeenCalled());
    it('should call ._centric()',() => expect(iHAG._centric).toHaveBeenCalled());
    it('should call .paper.connection()',() => expect(iHAG.paper.connection).toHaveBeenCalled());
    it('should have mouse events on rects', () => {
      jQuery.each(iHAG.data, (level, families) => {
        jQuery.each(families, (fam_num, family) => {
          jQuery.each(family.link, (linkIndex, link) => {
            if(link != family.id){
              expect(iHAG.paper.getById(`rec${family.id}`).events).toBeDefined();
            }
          });
        });
      });
    });
    it('should have mouse events on texts', () => {
      jQuery.each(iHAG.data, (level, families) => {
        jQuery.each(families, (fam_num, family) => {
          jQuery.each(family.link, (linkIndex, link) => {
            if(link != family.id){
              expect(iHAG.paper.getById(`text${family.id}`).events).toBeDefined();
            }
          });
        });
      });
    });
    it('should create the expected svg', () => {
      expect(iHAG.paper.canvas.outerHTML).toBe(mock.completeCanvas);
    });
  });

  describe('Raphael.fn.redrawPath()', () => {
    
  });

  describe('Raphael.fn.connection()', () => {
    
  });

  describe('Raphael.fn.reconnection()', () => {
    
  });

  describe('Raphael.fn.createPath()', () => {
    
  });
});