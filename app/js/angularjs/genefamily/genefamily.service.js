export default class Genefamily {
  constructor($http, $q){
    'ngInject';
    
    this._$http = $http;
    this._$q = $q;
  }

  getFamily(id){
    const baseurl = '/cgi-bin/genefamily/set';
    const url = baseurl + '?id=' + id;
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));  
  }

  getConnections(id){
    const baseurl = '/cgi-bin/genefamily/connections';
    const url = baseurl + '?id=' + id;
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));
  }

  getFamilyIndex(){
    const url = '/cgi-bin/genefamily/index';
    return this._$http.get(url);
  }

  getLocusTypeStats(id){
    const baseurl = '/cgi-bin/genefamily/locus-type-stats';
    const url = baseurl + '?id=' + id;
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));
  }
  
  getRecursiveLocusTypeStats(id){
    const baseurl = '/cgi-bin/genefamily/locus-type-stats';
    const url = baseurl + '?id=' + id + '&recursive=true';
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));
  }
  
  getGenesRecursively(id){
    const baseurl = '/cgi-bin/genefamily/all-genes-under-hierarchy';
    const url = baseurl + '?id=' + id;
    return this._$http.get(url)
             .then((response) => response)
             .catch((error) => this._$q.reject(error));
  }
}