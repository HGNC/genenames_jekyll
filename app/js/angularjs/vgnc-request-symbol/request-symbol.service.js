import RequestSymbol from './../request-symbol/request-symbol.service';

RequestSymbol.prototype.submit = function(params) {
  const url = '/cgi-bin/contact/vgnc-request-symbol';
  
  return this._$http({
    url: url,
    method: 'POST',
    data: this._$httpParamSerializerJQLike(params),
    headers : {
     'Content-Type': 'application/x-www-form-urlencoded'
    },
  }).then((res) => res.data).catch((err) => this._$q.reject(err));
}

RequestSymbol.prototype.species = function(params) {
  const url = '/cgi-bin/species-list';
  return this._$http({
    url: url,
    method: 'POST',
    data: this._$httpParamSerializerJQLike(params),
    headers : {
     'Content-Type': 'application/x-www-form-urlencoded'
    },
  }).then((res) => { return res.data; } ).catch((err) => this._$q.reject(err)); 
}

export default RequestSymbol;