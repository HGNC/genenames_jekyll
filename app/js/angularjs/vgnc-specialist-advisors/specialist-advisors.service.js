export default class SpecialistAdvisors {
  
  constructor($q, $http){
    'ngInject';

    this._$q = $q;
    this._$http = $http;
  }

  getAllAdvisors(){
    const url = '/cgi-bin/advisor/index-vgnc';

    return this._$http.get(url)
      .then((res) => res)
      .catch((err) => this._$q.reject(err));
  }
}