angular
  .module('hgnc.pubmedalizer')
  .factory('europePMC', europePMC);

europePMC.$inject = ['$q', '$http', '$exceptionHandler', '$sce', '$log'];

function europePMC ($q, $http, $exceptionHandler, $sce, $log){
  return {
    getReference: getReference
  };

  function getReference(pmids){
    var re = /\s*,\s*/;
    var query = pmids.split(re)
                     .map(makePmidParam)
                     .join(' OR ');
    var url = $sce.trustAsResourceUrl([
      'http://www.ebi.ac.uk/europepmc/webservices/rest/search?query=',
      query,
      '&resulttype=core&format=json'].join(''));
    
    return $http.jsonp(url)
                .then(getReferenceComplete)
                .catch(getReferenceFailed);

    function makePmidParam(pmid){return 'ext_id:'+pmid;}

    function getReferenceComplete(response){
      if(response.data.errCode){
        return $q.reject(response.data.errCode + ': '+ response.data.errMsg);
      } else {
        var data = [];
        for(var i = 0; i < response.data.resultList.result.length; i++){
          var rawRef = response.data.resultList.result[i];
          var refObj = {
            pmid: 'PMID: '+rawRef.pmid,
            pmidInt: rawRef.pmid,
            title: rawRef.title,
            authorString: 'Unknown',
            firstAuthor: 'Unknown',
            journal: 'Unknown'
          };
          if(rawRef.authorString){
            refObj.authorString = rawRef.authorString;
          }

          if(rawRef.journalInfo){
            refObj.journal = createJournal(rawRef.journalInfo, rawRef.pageInfo);
          }


          if(rawRef.authorList){
            refObj.firstAuthor = rawRef.authorList.author[0].fullName;
            if(rawRef.authorList.author.length > 1){
              refObj.etal = 'et al.';
            }
          }

          if(rawRef.abstractText){
            refObj.abstractText = 'Abstract: '+rawRef.abstractText;
          }
          data.push(refObj);
        }
        return data;
      }
    }

    function createJournal(journalInfo, pageInfo){
      var journal = journalInfo.journal.isoabbreviation + ' ';
      if(journalInfo.dateOfPublication){
        journal += journalInfo.dateOfPublication;
        journal += ';';
      }
      if(journalInfo.volume){
        journal += journalInfo.volume;
      }
      if(journalInfo.issue){
        journal += '('+journalInfo.issue+')';
      }
      if(pageInfo){
        journal += pageInfo;
      }
      return journal;
    }

    function getReferenceFailed(error){
      $exceptionHandler(error);
    }
  }
}