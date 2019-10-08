import Feedback from './../feedback/feedback.service';

Feedback.prototype.submit = function(params) {
  const url = '/cgi-bin/contact/vgnc-feedback';
  
  return this._$http({
    url: url,
    method: 'POST',
    data: this._$httpParamSerializerJQLike(params),
    headers : {
     'Content-Type': 'application/x-www-form-urlencoded'
    },
  }).then((res) => res.data).catch((err) => this._$q.reject(err));
}

export default Feedback;