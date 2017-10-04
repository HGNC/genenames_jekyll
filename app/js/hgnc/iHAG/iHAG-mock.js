export default class MockIHAG {
  constructor() {
    this.data = [
      [{
        id: "652",
        level: "-1",
        name: "Mitogen-activated protein kinase cascade",
        link: ["652"]
      }],
      [{
        id: "654",
        level: "0",
        name: "Mitogen-activated protein kinase kinase kinases",
        link: ['652']
      }],
    ];
    this.userSettings = {containerID: 'family-hag'};
    this.settings = {
      titleColor             : "#444",
      titleText              : "Horizontal acyclic graph",
      titleFontFamily        : "Tahoma,Verdana,Arial,Helvetica,sans-serif",
      titleFontSize          : "20",
      titlePosX              : "10",
      titlePosY              : "12",

      lineColor              : "#444",
      highlightColor         : "#B40000",
      subjectRectFillColor   : "#444",
      subjectRectStrokeColor : "#444",
      subjectTextColor       : "#000",
      subjectActiveOpacity   : 1,
      subjectNormOpacity     : .25,

      defaultRectFillColor   : "#444",
      defaultRectStrokeColor : "#444",
      defaultTextColor       : "#FFF",
      defaultActiveOpacity   : .25,
      defaultNormOpacity     : 1,

      minPaperX              : 924,
      minPaperY              : 1,
      layout                 : 'centric',//'topOrientated';
      targetSubjectID        : 0,
      containerID            : 'family-hag',
      paperColor             : '#F1F4F7'
    };
    this.constructorCanvas = '<svg height="2492" version="1.1" width="528" xmlns="http://www.w3.org/2000/svg" style="overflow: hidden; position: relative; background-color: rgb(241, 244, 247);"><desc>Created with Raphaël 2.1.0</desc><defs></defs><text style="text-anchor: start; font: 800 20px Tahoma,Verdana,Arial,Helvetica,sans-serif;" x="10" y="12" text-anchor="start" font="10px &quot;Arial&quot;" stroke="none" fill="#444444" font-size="20px" font-family="Tahoma,Verdana,Arial,Helvetica,sans-serif" font-weight="800"><tspan dy="7">Horizontal acyclic graph</tspan></text></svg>';
    this.completeCanvas = '<svg height="164.1999969482422" version="1.1" width="924" xmlns="http://www.w3.org/2000/svg" style="overflow: hidden; position: relative; background-color: rgb(241, 244, 247);" viewBox="0 0 924 164.1999969482422" preserveAspectRatio="xMinYMin"><path style="" fill="none" stroke="#444444" d="M249,82.1C202,82.1,202,82.1,155,82.1"></path><rect x="250" y="65.39999961853027" width="141" height="33.39999771118164" r="2" rx="2" ry="2" fill="#444444" stroke="#444444" style="fill-opacity: 1; cursor: move;" fill-opacity="1" stroke-width="2" id="rec654"></rect><rect x="13" y="65.39999961853027" width="141" height="33.39999771118164" r="2" rx="2" ry="2" fill="#444444" stroke="#444444" style="fill-opacity: 1; cursor: move;" fill-opacity="1" stroke-width="2" id="rec652"></rect><desc>Created with Raphaël 2.1.0</desc><defs></defs><text style="text-anchor: start; font: 800 20px Tahoma,Verdana,Arial,Helvetica,sans-serif;" x="10" y="12" text-anchor="start" font="10px &quot;Arial&quot;" stroke="none" fill="#444444" font-size="20px" font-family="Tahoma,Verdana,Arial,Helvetica,sans-serif" font-weight="800" stroke-width="1"><tspan dy="7">Horizontal acyclic graph</tspan></text><text style="text-anchor: start; font: 12px Luxi Sans,Helvetica,Arial,Geneva,sans-serif; cursor: move;" x="15" y="82.10000038146973" text-anchor="start" font="10px &quot;Arial&quot;" stroke="none" fill="#ffffff" font-size="12px" font-family="Luxi Sans,Helvetica,Arial,Geneva,sans-serif" id="text652" stroke-width="1"><tspan dy="-3.1999988555908203">Mitogen-activated protein</tspan><tspan dy="14.399999999999999" x="15">kinase cascade</tspan></text><text style="text-anchor: start; font: 12px Luxi Sans,Helvetica,Arial,Geneva,sans-serif; cursor: move;" x="252" y="82.10000038146973" text-anchor="start" font="10px &quot;Arial&quot;" stroke="none" fill="#ffffff" font-size="12px" font-family="Luxi Sans,Helvetica,Arial,Geneva,sans-serif" id="text654" stroke-width="1"><tspan dy="-3.1999988555908203">Mitogen-activated protein</tspan><tspan dy="14.399999999999999" x="252">kinase kinase kinases</tspan></text></svg>';
  }
}