import SymbolReport from "./../symbol-report/symbol-report.service";


SymbolReport.prototype.getReport = function(param) {
  if(param.match(/^(?:VGNC:\d+)|(?:\d+)$/i)){
    param = `id=${param}`;
  } else {
    param = `symbol=${param}`;
  }
  const url = `/cgi-bin/gene/vgnc-symbol-report?${param}`;
  return this._$http.get(url)
  .then((response) => response)
  .catch((error) => this._$q.reject(error));
}

SymbolReport.prototype.getParam = function(){
	const params = this._$location.path().split("/");
  let ajaxParam;
  if(params[1] === "vgnc_id"){
  	ajaxParam = params[2];
  } else if (params[1] === "symbol"){
  	ajaxParam = params[2];
  } else {
  	throw new Error("No VGNC ID or symbol was provided in the URL!");
  }
  return ajaxParam;
}

export default SymbolReport;