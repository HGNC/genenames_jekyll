import angular from 'angular';
import 'angular-no-captcha';

// Mount on window for testing
let feedbackModule = angular.module('hgnc.feedback', [
  'noCAPTCHA'
]);

import feedbackConfig from './feedback.config';
angular.module('hgnc.feedback').config(feedbackConfig);

import FeedbackService from './feedback.service';
angular.module('hgnc.feedback').service('Feedback', FeedbackService);

import FeedbackCtrl from './feedback.controller';
angular.module('hgnc.feedback').controller('FeedbackCtrl', FeedbackCtrl);

export default feedbackModule;