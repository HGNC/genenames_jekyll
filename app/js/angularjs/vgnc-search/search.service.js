import Search from './../search/search.service';

Search.prototype.createURL = function() {
	const ajaxURL = {
		'/all': '/cgi-bin/search/vgnc-all',
		'/genes': '/cgi-bin/search/vgnc-gene',
		'/groups': '/cgi-bin/search/vgnc-group',
		'/site': '/cgi-bin/search/site'
	};

	let searchURL = ajaxURL[this._Location.path()] || ajaxURL['/all'];

	const params = [];
	const paramObjs = this._Location.search();

	for (let param in paramObjs) {
		if (typeof paramObjs[param] === 'string') {
			params.push(param + '=' + paramObjs[param]);
		} else {
			const multiParams = paramObjs[param];
			for (var i = 0; i < multiParams.length; i++) {
				params.push(param + '=' + multiParams[i]);
			}
		}
	}
	if (params.length) {
		searchURL = searchURL + '?' + params.join('&');
	}
	return searchURL;
}

export default Search;
