/* jshint quotmark: false */
angular
  .module('hgnc.hcop')
  .factory('HCOPFileSaver', HCOPFileSaver);

HCOPFileSaver.$inject = ['FileSaver', 'Blob', '$log'];




function HCOPFileSaver (FileSaver, Blob, $log){
  

  var hcopFileSaver = function(data, resources) {
    this.data = data;
    this.resources = resources;
  };

  hcopFileSaver.prototype.toText = function() {
    var self = this;
    var time = Date.now();
    var orderedData = [];
    for (var query in self.data) {
      if(self.data.hasOwnProperty(query)) {
        orderedData[self.data[query].index] = self.data[query].data;
      }
    }
    var header = [
      'Primary species',
      'Ortholog species',
      'Primary symbol',
      'Ortholog symbol',
      'Primary species DBID',
      'Ortholog species DBID',
      'Primary Ensembl ID',
      'Ortholog Ensembl ID',
      'Primary NCBI gene ID',
      'Ortholog NCBI gene ID',
      'Assertion source(s)'
    ].join("\t");
    var output = [];
    for (var i = 0; i < orderedData.length; i++) {
      //result
      for (var j = 0; j < orderedData[i].predictions.length; j++){
        //predictions within a species
        for (var k = 0; k < orderedData[i].predictions[j].length; k++) {
          //prediction
          var evidence = [];
          for (var l = 0; l < orderedData[i].predictions[j][k].evidence.length; l++){
            //evidence
            evidence.push(orderedData[i].predictions[j][k].evidence[l].source);
          }
          
          var line = [];
          line.push(orderedData[i].species_name);
          line.push(orderedData[i].predictions[j][k].species_name);
          
          line.push(orderedData[i].gene_symbol);
          line.push(orderedData[i].predictions[j][k].gene_symbol);

          line.push(orderedData[i].mod_id);
          line.push(orderedData[i].predictions[j][k].mod_id);

          line.push(orderedData[i].ensembl_id);
          line.push(orderedData[i].predictions[j][k].ensembl_id);

          line.push(orderedData[i].ncbi_gene_id);
          line.push(orderedData[i].predictions[j][k].ncbi_gene_id);

          line.push(evidence.join());
          output.push(line.join("\t"));
        }
      } 
    }
    var body = output.join("\n");
    var file = header+"\n"+body;
    var blob = new Blob([file], { type: 'text/plain; charset=utf-8' });
    FileSaver.saveAs(blob, 'hcop-'+time+'.txt');
  };
  
  hcopFileSaver.prototype.toJSON = function() {
    var self = this;
    var time = Date.now();
    var blob = new Blob([angular.toJson(self.data)], { type: 'application/json' });
    FileSaver.saveAs(blob, 'hcop-'+time+'.json');
  };

  return hcopFileSaver;
}
