import SpecialistAdvisors from './../specialist-advisors/specialist-advisors.service';

SpecialistAdvisors.prototype.getAllAdvisors = function(param) {
  const url = '/cgi-bin/advisor/index-vgnc';

  return this._$http.get(url)
    .then((res) => res)
    .catch((err) => this._$q.reject(err));
}

export default SpecialistAdvisors;