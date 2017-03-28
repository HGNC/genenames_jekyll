import jQuery from 'jquery';
import 'jquery.raphael.spinner';
import 'qTip';
import IHAG from './../iHAG/iHAG';

export default class GFMap {
  constructor(id, settings, familyID){
    this._jQuery = jQuery;
    this.id = id;
    this.setID = familyID ? familyID : this._jQuery(`div#${id}`).attr('data-gf-id');
    this.settings = {
      titleColor             : '#003366',
      titleText              : 'Gene family hierarchy map',
      titleFontSize          : '19.2',
      titleFontFamily        : 'Luxi Sans,Helvetica,Arial,Geneva,sans-serif',
      lineColor              : '#444',
      highlightColor         : '#B40000',
      subjectRectFillColor   : '#EF981B',
      subjectRectStrokeColor : '#EF981B',
      subjectTextColor       : '#444',
      subjectActiveOpacity   : 0.25,
      subjectNormOpacity     : 1,
      defaultRectFillColor   : '#003366',
      defaultRectStrokeColor : '#003366',
      defaultTextColor       : '#FFF',
      defaultActiveOpacity   : 0.25,
      defaultNormOpacity     : 1,
      minPaperX              : 1,
      minPaperY              : 1,
      layout                 : 'centric',
      targetSubjectID        : this.setID,
      containerID            : this.id,
      spinnerColor           : '#003366',
      qTipTextColor          : '#003366',
      qTipColor              : '#F1F5F8',
      fontFamily             : 'Luxi Sans,Helvetica,Arial,Geneva,sans-serif'
    };

    for(let key in settings){
      if (!settings.hasOwnProperty(key)) continue;
      if(this.settings.hasOwnProperty(key)) this.settings[key] = settings[key];
    }
    
    this._jQuery.fn.qtip.styles.hgnc = {
      'font-size': '100%',
      padding: 5,
      width: 'auto',
      color: this.settings.qTipTextColor,
      border: {
        width: 1,
        radius: 2,
        color: this.settings.qTipTextColor
      },
      tip: {
        corner: 'topMiddle',
        size: {
          x: 12,
          y: 8,
        }
      }
    };
  }

  draw(){
    this._jQuery('<div>').attr({id: `${this.id}-setmap-spinner`}).css({margin: '0 auto', width: '10%'}).appendTo(this._jQuery(`div#${this.id}`));
    this._jQuery(`#${this.id}-setmap-spinner`).spinner({dashes: 120, innerRadius: 10, outerRadius: 15, color: this.settings.spinnerColor});
    const jqxhr = this._jQuery.getJSON( `/cgi-bin/genefamily/connections?id=${this.setID}`, (json) => {
      const iHAG = new IHAG(json, this.settings);
      const levels = iHAG.draw(json, this.settings);
      this._jQuery.each(levels, (levelNum, level) => {
        this._jQuery.each(level, (famNum, fam) => {
          let content = '<div style="margin-top:5px"><a href="/data/genefamily/#!/set/';
          content    += `${fam.id}" style="color:#003366;">View family</a></div>`;
          const qTipSettings = {
            content: content,
            show: {when: {event: 'mouseover'}},
            hide: { when: {event: 'mouseout'}, fixed: true, delay: 1000 },
            style: {
              fontFamily: this.settings.fontFamily,
              fontSize: 14,
              width: 90,
              padding: 5,
              background: this.settings.qTipColor,
              color: this.settings.qTipTextColor,
              textAlign: 'left',
              border: {
                radius: 3,
                color: this.settings.qTipTextColor
              },
              tip: 'bottomLeft',
            },
            position: {
               corner: {
                  target: 'topLeft',
                  tooltip: 'bottomLeft'
              }
            }
          };
          this._jQuery(`#text${fam.id}` ).qtip(qTipSettings);
        });
      });
      this._jQuery(`div#${this.id}-setmap-spinner`).remove();
    });  
  }
}