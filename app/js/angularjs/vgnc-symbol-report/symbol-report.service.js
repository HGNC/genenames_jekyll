import SymbolReport from './../symbol-report/symbol-report.service';


SymbolReport.prototype.getReport = function(param) {
  const url = `/cgi-bin/gene/vgnc-symbol-report?${param}`;
  return this._$http.get(url)
                    .then((response) => {
                      if(response.data.external_resources.references){
                        var pubmedIDs = [];
                        for (var i=0; i<response.data.external_resources.references.length; i++){
                          pubmedIDs.push(response.data.external_resources.references[i].id);
                        }
                        response.data.external_resources.references = {
                          pubmed_ids: pubmedIDs.join()
                        };
                      }
                      return response.data;
                    })
                    .catch((error) => {
                      this._$q.reject(error)
                    });
}

SymbolReport.prototype.getParam = function(){
	const params = this._$location.path().split('/');
  let ajaxParam;
  if(params[1] === 'vgnc_id'){
  	ajaxParam = `id=${params[2]}`;
  } else if (params[1] === 'symbol'){
  	ajaxParam = `symbol=${params[2]}`;
  } else {
  	throw new Error('No VGNC ID or symbol was provided in the URL!');
  }
  return ajaxParam;
}

export default SymbolReport;