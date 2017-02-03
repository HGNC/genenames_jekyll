import jQuery from 'jquery';

jQuery.browser = {};
(function () {
  jQuery.browser.msie = false;
  jQuery.browser.version = 0;
  if (navigator.userAgent.match(/MSIE ([0-9]+)\./)) {
    jQuery.browser.msie = true;
    jQuery.browser.version = RegExp.$1;
  }
})();

function getRGBComponents(color) {
    var r = color.substring(1, 3);
    var g = color.substring(3, 5);
    var b = color.substring(5, 7);
    return {
       R: parseInt(r, 16),
       G: parseInt(g, 16),
       B: parseInt(b, 16)
    };
}

import Raphael from 'raphael-browserify';
import 'jquery.mCustomScrollbar';
import 'jquery.raphael.spinner';
import 'qTip';

export default class PfamDomDraw {
  constructor (gene, uniprot, settings){
    this.gene = gene;
    this.uniprot = uniprot;
    this.settings = (typeof settings === 'undefined') ? {} : settings;
    this.settings.spinnerColor = this.settings.spinnerColor ? this.settings.spinnerColor : '#000';

    this.bVersion = 999; // we assume a sane browser
    if (navigator.appVersion.indexOf("MSIE") != -1){
      // bah, IE again, lets downgrade version number
      this.bVersion = parseFloat(navigator.appVersion.split("MSIE")[1]);
    }
    this._document = document;
  }

  _getRGBComponents(color) {
    const r = color.substring(1, 3);
    const g = color.substring(3, 5);
    const b = color.substring(5, 7);
    return {
       R: parseInt(r, 16),
       G: parseInt(g, 16),
       B: parseInt(b, 16)
    };
  }

  _idealTextColor(bgColor){
    const nThreshold = 146; // 105 was the original
    const components = this._getRGBComponents(bgColor);
    const bgDelta = (components.R * 0.299) + (components.G * 0.587) + (components.B * 0.114);
    return ((255 - bgDelta) < nThreshold) ? "#000000" : "#ffffff";
  }

  _create_dom(paper, region, id, scale){
    const start  = parseInt((parseInt(region.start)/parseInt(scale)) + 9);
    const end    = parseInt((parseInt(region.end)/parseInt(scale)) + 9);
    const length = end - start;
    const dom = paper.rect(
      start,  //start position X
      10.5,    //start position Y constant
      length, //length
      20,     //width constant
      10      //radius of curve constant
    ).attr({
      fill:   `90-#ffffff-${region.colour}:50-#ffffff`,
      stroke: region.colour,//'none',
      cursor: 'pointer'
    });
    const text_len = region.text.length * 9;
    if(length > text_len + 2){
      const textstart = parseInt((length/2) + start);
      const textcol = this._idealTextColor(region.colour);
      const text = paper.text(textstart, 20, region.text).attr({
        'fill': textcol,
        'font-size': 10,
        'cursor': 'pointer'
      });
      text.node.id = `${id}text`;
      jQuery(`#${id}text`).qtip({
        content: `<strong>${region.text}</strong>: ${region.metadata.description} [Pfam:${region.metadata.accession}]`,
        style: {
          width: 200,
          padding: 5,
          background: '#F1F5F8',
          color: '#003366',
          textAlign: 'center',
          border: {
              width: 1,
              radius: 3,
              color: '#003366'
          },
          tip: 'bottomMiddle',
        },
        position: {
            target: 'mouse',
              corner: {
                tooltip: 'bottomMiddle'
              }
        }
      });
      jQuery(`#${id}text`).click(() => {
        this._document.location.href=`http://pfam.xfam.org${region.href}`;
      });
    }
    dom.node.setAttribute('id', id);
    jQuery(`#${id}`).qtip({
      content: `<strong>${region.text}</strong>: ${region.metadata.description} [Pfam:${region.metadata.accession}]`,
      style: {
        width: 200,
        padding: 5,
        background: '#F1F5F8',
        color: '#003366',
        textAlign: 'center',
        border: {
            width: 1,
            radius: 3,
            color: '#003366'
        },
        tip: 'bottomMiddle',
      },
      position: {
        target: 'mouse',
          corner: {
            tooltip: 'bottomMiddle'
          }
      }
    });
    jQuery(`#${id}`).click(function(){
      this._document.location.href=`http://pfam.xfam.org${region.href}`;
    });
    return dom;
  }

  _create_paper(drawID, length, scale){
    //id, length, scale, up, gene
    const scaled_length = parseInt(parseInt(length)/parseInt(scale));
    const paperlength = parseInt(scaled_length) + 20;
    const paper = Raphael(drawID, paperlength, 43);
    paper.setViewBox(0,0,paperlength,43);
    paper.canvas.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    
    //line is constant
    const line = paper.rect(10, 18, parseInt(scaled_length), 5, 2.5).attr({
      fill:   'grey',
      stroke: 'none'
    });
    if(this.gene){
      const geneSize = (this.gene.length + 8) * 3;
      const geneText = paper.text(geneSize, 2, `Gene: ${this.gene},`).attr({
        'fill': '#000',
        'font-size': 10,
        'cursor': 'pointer'
      });
      
      geneText.node.setAttribute("class",`${this.gene}-text`);
      jQuery(`.${this.gene}-text`).click(() => {
        this._document.location.href=`/data/gene-symbol-report/#!/symbol/${this.gene}`;
      });

      const upSize = (this.uniprot.length + 5) * 3;
      const upText = paper.text(upSize + (geneSize *2), 2, `UniProt: ${this.uniprot}`).attr({
        'fill': '#000',
        'font-size': 10,
        'cursor': 'pointer'
      });
      upText.node.id = `${this.uniprot}-text`;
      jQuery(`#${this.uniprot}-text`).click(() => {
        this._document.location.href=`http://www.uniprot.org/uniprot/${this.uniprot}`;
      });
    } else {
      const upSize = (this.uniprot.length + 8) * 3;
      const upText = paper.text(upSize, 2, `UniProt: ${this.uniprot}`).attr({
        'fill': '#000',
        'font-size': 10,
        'cursor': 'pointer'
      });
      upText.node.id = `${this.uniprot}-text`;
    jQuery(`#${this.uniprot}-text`).click(() => {
        this._document.location.href=`http://www.uniprot.org/uniprot/${this.uniprot}`;
      });
    }
    paper.text(parseInt(scaled_length) - 25, 36, `${length} amino acids`).attr({
      'fill': '#000',
      'font-size': 10
    });
    line.node.id = 'line';
    return paper;
  }

  _draw_protein(index, container){
    //settings, container, i, up, gene
    const drawID = `draw${index}`;
    jQuery('<div>').attr({id: drawID}).css({overflow: 'auto', 'max-width': '1108px'}).appendTo(jQuery(container));
    jQuery('<div>').attr({id: `spinner${index}`}).css({margin: '0 auto', width: '10%'}).appendTo(jQuery(`#${drawID}`));
    jQuery(`#spinner${index}`).spinner({dashes: 120, innerRadius: 10, outerRadius: 15, color: this.settings.spinnerColor});
    // 'http://pfam.xfam.org/protein/' + this.uniprot + '/graphic'
    const jqxhr = jQuery.getJSON(`/cgi-bin/protein/pfam-domains?up=${this.uniprot}`, (data) => {
      let tot_len;
      jQuery.each(data, (index, prot) => {
        let length = parseInt(prot.length);
        let scale = 1;
        if(length > 896){
          if(length/896 >= 1.5) scale = 2;
        }

        const paper = this._create_paper(drawID, length, scale);
        const regions = prot.regions;
        for (let domI in regions) {
          this._create_dom(paper, regions[domI], `dom${index}-${domI}`, scale);
        }
        length = parseInt(length/scale);
        tot_len = length+20;
        jQuery(`div#${drawID} svg`).attr('width', tot_len);
        jQuery(`div#${drawID} svg`).attr('height', 48);
        const marg = tot_len /2;
        jQuery(`div#${drawID} svg`).css({left: '50%', 'margin-left': `-${marg}`});
        jQuery(`#spinner${index}`).remove();
      });

      jQuery(`#${drawID}`).mCustomScrollbar({
        axis:'x',
        theme:'3d-thick-dark',
        scrollInertia: 0
      });

      jQuery('.mCSB_container').css({width: `${tot_len}px`})

    }).fail(( jqxhr, textStatus, error ) => {
      const err = `${textStatus}, ${error}`;
      console.warn( `Pfam request Failed: ${err}` );
      jQuery(`#spinner${index}`).remove();
      jQuery(`#${drawID}`).append('<p style="text-align:center; color: red; font-family:monospace">Error fetching Pfam data</p>');
    });

    jQuery(`#${drawID}`).css({
      height: '70px'
    });
  }

  pfam_doms(){
    if (this.bVersion > 7) {
      jQuery('.pfamDomDrawContainer').each((index, container) => {
        this._draw_protein(index, container);
      });
    }
    else{
      jQuery('#drawContainer').remove();
      console.warn("Code does not support IE < 8");
    }
  }
}