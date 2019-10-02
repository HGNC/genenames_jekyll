import GeneGroup from './../genegroup/genegroup.service';

GeneGroup.prototype.getGroup = function(id){
  const baseurl = '/cgi-bin/genegroup/vgnc-group';
  const url = baseurl + '?id=' + id;
  return this._$http.get(url)
           .then((response) => response)
           .catch((error) => this._$q.reject(error)); 
}

GeneGroup.prototype.getConnections = function(id){
  const baseurl = '/cgi-bin/genegroup/vgnc-connections';
  const url = baseurl + '?id=' + id;
  return this._$http.get(url)
           .then((response) => response)
           .catch((error) => this._$q.reject(error));
}

GeneGroup.prototype.getGroupIndex = function(){
	const url = '/cgi-bin/genegroup/vgnc-index';
	return this._$http.get(url);
}

GeneGroup.prototype.getLocusTypeStats = function(id){
  const baseurl = '/cgi-bin/genegroup/vgnc-locus-type-stats';
  const url = baseurl + '?id=' + id;
  return this._$http.get(url)
           .then((response) => response)
           .catch((error) => this._$q.reject(error));
}

GeneGroup.prototype.getRecursiveLocusTypeStats = function(id){
  const baseurl = '/cgi-bin/genegroup/vgnc-locus-type-stats';
  const url = baseurl + '?id=' + id + '&recursive=true';
  return this._$http.get(url)
           .then((response) => response)
           .catch((error) => this._$q.reject(error));
}


GeneGroup.prototype.getGenesRecursively = function(id){
  const baseurl = '/cgi-bin/genegroup/vgnc-all-genes-under-hierarchy';
  const url = baseurl + '?id=' + id;
  return this._$http.get(url)
           .then((response) => response)
           .catch((error) => this._$q.reject(error));
}

export default GeneGroup;