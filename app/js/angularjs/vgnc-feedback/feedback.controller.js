import FeedbackCtrl from './../feedback/feedback.controller';

FeedbackCtrl.prototype.successModal = function(){
  this._Modal.open({
    title: 'Thank you for your feedback',
    content: `Your comments have been forwarded to the VGNC team and we shall respond back to you at the following address: ${this.email}` 
  });
}

export default FeedbackCtrl;