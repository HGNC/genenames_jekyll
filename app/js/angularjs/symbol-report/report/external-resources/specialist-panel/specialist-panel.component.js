import ExtResCtrl from './../external-resources.controller';

const SpecialistPanel = {
  templateUrl: 'symbol-report/report/external-resources/specialist-panel/specialist-panel.html',
  bindings: {
    specialistData: '<',
    defaultClosed: '@'
  },
  controller: ExtResCtrl
};

export default SpecialistPanel;