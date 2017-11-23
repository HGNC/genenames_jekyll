---
layout:     default
title:      HCOP help
date:       2016-07-20
mod_date:   Wednesday, July 20, 2016
author:     Kristian Gray
editor:     Kristian Gray
published:  true
---

<p>The <strong>HGNC Comparison of Orthology Predictions (HCOP)</strong> search is a tool that integrates and displays the orthology assertions predicted for a specified human gene, or set of human genes, by <a href="http://eggnog.embl.de/version_4.0.beta/">eggNOG</a>, <a href="https://www.ensembl.org/info/genome/compara/index.html">Ensembl Compara</a>, <a href="/">HGNC</a>, <a href="https://www.ncbi.nlm.nih.gov/homologene">HomoloGene</a>, <a href="http://inparanoid.sbc.su.se/cgi-bin/index.cgi">Inparanoid</a>, <a href="http://omabrowser.org/">OMA</a>, <a href="http://orthodb.org">OrthoDB</a>, <a href="http://orthomcl.org/orthomcl/">OrthoMCL</a>, <a href="http://www.pantherdb.org/">Panther</a>, <a href="http://phylomedb.org/">PhylomeDB</a>, <a href="http://www.treefam.org">TreeFam</a> and <a href="http://zfin.org/">ZFIN</a>. An indication of the reliability of a prediction is provided by the number of databases which concur. HCOP was originally designed to show orthology predictions between human and mouse, but has been expanded to include data from chimp, macaque, rat, dog, horse, cow, pig, opossum, platypus, chicken, anole lizard, xenopus, zebrafish, <em>C. elegans</em>, <em>Drosophila</em> and <em>S. cerevisiae,</em> meaning that there are currently 18 genomes available for comparison in HCOP.</p>

<h2>Using the search</h2>
<p>Orthology assertions can be obtained for a gene by searching with its Ensembl gene identifier or its NCBI Gene identifier. For species with either a model organism or nomenclature database you can also search with an approved gene symbol, an approved gene name or the gene identifier from that database. The species of the query gene must be selected using the drop down menu in the "Search for ortholog(s) between;" section of the form, and one or more species for which you wish to see orthology data should be selected using the species check boxes just below this. If your query is not a human gene you will only be able to identify orthologs beween the species you have provided gene information for and human. In the latest version of HCOP you can now specify which orthology sources you wish to see represented in the results. To include or exclude particular sources use the checkboxes in the 'include orthologs from' section of the form. If you choose to exclude a certain source then orthologs assignments made based <strong>only</strong> on evidence from that source will be excluded from the result set. You will still see assignments made by the excluded source appearing in results where the orthology assignment is supported by one or more of the other ortholog sources you have selected to use for the search. Not all sources have data for every species see the section on 'origins of the data' to find out what data are available. The results provide basic data about the query and its predicted homologs as well as a list of databases that support the assertion and links to further information.</p>
<p>The consensus orthology assertions for multiple genes can be viewed simultaneously by searching with a list of query terms, separated by commas, newlines or spaces. This list may either be pasted into the 'enter identifier(s)' box or uploaded as a file using the 'upload file' option on the form. If you have entered information into the 'enter identifiers' text box but then decide you would rather upload a file containing your data you must either delete the data in the text box or clear the form using the 'reset' button before uploading your file of data.</p>
<p>If provided with a list of terms (either comma, space or newline delimited), HCOP searches with each term in turn e.g. ABCA1 ABCA2 ABCA3. A separate result panel will appear for each query term that produces a result. If more than one query term was supplied the results sections may be scrollable.</p>
<p>HCOP supports wild cards. Use _ to substitute for a single character and * or % to substitute for 1 or more characters. For example ABCA* fetches all genes beginning ABCA, while ABCA_ fetches only ABCA1 to ABCA9. It is not advisable to start a query with a wildcard as the database will not be able to use its indexes and the search will be slow.</p>
<p>Searches are case insensitive. The 'HGNC:', 'MGI:', 'RGD:', 'ZFIN', 'SGD:', 'XENBASE', 'BGD:' or 'CGNC:' databse identifier prefixes are not required, but the search will work whether they are included or not.</p>

<h2>Search results</h2>
<p>The latest version of HCOP has changed the way in which the results are displayed to make it more user friendly. Each query term that has an ortholog assignment in one or more of the ortholog species selected will have a results panel like this:</p>
<figure>
  <img src="/img/hcop-result-946x622.png" class="img-responsive center-block" alt="Example HCOP result">
</figure>
<p>At the top of the results panel in the blue section you will see data relating to the query term you supplied. Below this you will see a section for each ortholog that has been returned. For the both the query and orthologs you should see:</p>
<dl class="group-spaced">
  <dt>Gene symbol</dt>
  <dd>This will either be prefixed with 'Approved symbol' to indicate that the symbol was assigned by a nomenclature committee or with 'Gene symbol' to indicate that it is not an approved symbola non-approved symbol may in some cases be listed as 'Unknown'. If you hover your mouse over the information icon to the left of the symbol a popup will tell you where we got the symbol data from.</dd>
  <dt>Gene name</dt>
  <dd>Again this will be prefixed with 'Approved name' to indicate that the name was assigned by a nomenclature committee or with 'Gene name' to indicate that this is not an approved name. If you hover your mouse over the information icon to the left of the name a popup will tell you where we got the name data from.</dd>
  <dt>Locus type</dt>
  <dd>This is the locus type of the gene; if you hover your mouse over the information icon to the left of the name a popup will tell you where we got the locus type information from.</dd>
  <dt>Chromosomal location</dt>
  <dd>The chromosomal location of the gene.</dd>
  <dt>Gene resources</dt>
  <dd>Links to the gene in its model organism or nomenclature database, Ensembl and NCBI Gene where applicable.</dd>
</dl>
<p>For each ortholog gene you will also see a section labelled 'Assertion derived from:' that contains a series of icons. These icons represent the ortholog sources that support this orthology assignement. Clicking on the icon will take you to the entry for that gene in the orthology database, while hovering over the icon will give you the full name of the ortholog data source.</p>

<h2>Origins of the data</h2>
<p>The data behind HCOP is stored in a MySQL database to allow for rapid querying. Each orthology assignment is stored as a pair of genes, with mapped database identifiers and basic gene data as well as a list of associated databases that support that assertion. The data in HCOP is updated weekly by running a pipeline that first works out if we have new data from any of our orthology sources and then updates the data as required. We currently import <strong>gene data</strong> from:</p>
<ul>
  <li>Ensembl</li>
  <li>HGNC</li>
  <li>MGI</li>
  <li>NCBI Gene</li>
  <li>RGD</li>
  <li>Xenbase and</li>
  <li>ZFIN</li>
</ul>
<p>These data are used to ensure that we have the current approved gene symbols, names, locus types and location information from the appropriate nomenclature or model organism database. For those species without a nomenclature committee (currently this applies to chimp, macaque, dog, horse, cow, pig, opossum and platypus) or where a nomenclature resource exists but gene data are not available (anole lizard) in a form we can use in our pipeline we take this information from the NCBI Gene database or from Ensembl if the gene in question can not be mapped to an NCBI Gene identifier.</p>
<p><strong>Orthology data</strong> are imported from various sources, the table below details the sources we use, the current version of the data and the species this applies to:</p>
<table class="table">
  <thead>
    <tr>
      <th>Orthology Source</th>
      <th>Version</th>
      <th>Species data applies to</th>
    </tr>
  </thead>
  <tbody>
 
    <tr>
      <td>eggNOG</td>
      <td>Version 4.5</td>
      <td>All species</td>
    </tr>
    <tr>
      <td>Ensembl</td>
      <td>Release 84</td>
      <td>All species</td>
    </tr>
    <tr>
      <td>HGNC</td>
      <td>N/A</td>
      <td>Human and mouse</td>
    </tr>
    <tr>
      <td>HomoloGene</td>
      <td>Release 68</td>
      <td>Human, chimp, macaque, mouse, rat, dog, cow, chicken, xenopus, zebrafish, C. elegans, fruitfly and S. cerevisiae</td>
    </tr>
    <tr>
      <td>Inparanoid</td>
      <td>Version 8.0</td>
      <td>All species</td>
    </tr>
    <tr>
      <td>OMA</td>
      <td>Release 16</td>
      <td>All species</td>
    </tr>
    <tr>
      <td>OrthoDB</td>
      <td>Version 8</td>
      <td>Human, chimp, macaque, mouse, rat, dog, horse, cow, pig, opossum, platypus, chicken, anole lizard, xenopus, zebrafish, C. elegans and fruitfly</td>
    </tr>
    <tr>
      <td>OrthoMCL</td>
      <td>Version 5</td>
      <td>Human, chimp, macaque, mouse, rat, dog, horse, opossum, platypus, chicken, zebrafish, C. elegans and fruitfly</td>
    </tr>
    <tr>
      <td>Panther</td>
      <td>Version 10.0</td>
      <td>Human, chimp, macaque, mouse, rat, dog, horse, cow, opossum, platypus, chicken, zebrafish, C. elegans and S. cerevisiae</td>
    </tr>
    <tr>
      <td>PhylomeDB</td>
      <td>Version 4, data are taken from phylome 514</td>
      <td>Human, chimp, macaque, mouse, rat, dog, cow, opossum, platypus, chicken, xenopus, zebrafish, C. elegans, fruitfly and S. cerevisiae</td>
    </tr>
    <tr>
      <td>TreeFam</td>
      <td>Release 9.0</td>
      <td>All species</td>
    </tr>
    <tr>
      <td>ZFIN</td>
      <td>N/A</td>
      <td>Human and zebrafish</td>
    </tr>
  </tbody>
</table>
<p>For versioned orthology sources the pipeline used for updating HCOP will detect that the version of the data has changed and update the data accordingly. For those ortholog sources where no data version is specified the data will be updated each time the HCOP pipeline is run (currently weekly), so that HCOP will never be more than one week out of sync with the data source.</p>
<p>If there is an orthology source that you would like to see in HCOP please contact us via email hgnc@genenames.org and we will see if it is possible for it to be incorporated.</p>

<h2>Using the Bulk dowloads tool</h2>
<p>For your convenience we have pre-calculated some files of HCOP data that you can download from our <a href="ftp://ftp.ebi.ac.uk/pub/databases/genenames/hcop/">FTP site</a>. You have the option of getting a file containing human and ortholog data from a single species, or human and ortholog data from all HCOP species in a single file. For the human - single ortholog species files the '6 Column' output returns the raw assertions, Ensembl gene IDs and Entrez Gene IDs for human and one other species, while the '15 Column' output includes additional information such as the chromosomal location, accession numbers and where possible references the approved gene nomenclature.</p>
<p>The files containing all species ortholog data have an additional column at the start giving the taxon id for each ortholog species.</p>

<h2>Referencing the HGNC Comparison of Orthology Predictions search tool</h2>
<p>If you use this tool or the '<a href="/tools/hcop">Bulk Downloads</a>' in published work please reference:</p>
<ul>
  <li>Wright MW, Eyre TA, Lush MJ, Povey S and Bruford EA. <strong>HCOP: The HGNC Comparison of Orthology Predictions Search Tool.</strong> Mamm Genome. 2005 Nov; 16(11):827-828. PMID:<a href="https://www.ncbi.nlm.nih.gov/pubmed/16284797?dopt=Abstract">16284797</a> <a href="/files/PMID16284797.pdf"><strong>PDF</strong></a></li>
  <li>Eyre TA, Wright MW, Lush MJ and Bruford EA. <strong>HCOP: a searchable database of human orthology predictions.</strong>&nbsp;Brief Bioinform. 2007 Jan;8(1):2-5. PMID:<a href="https://www.ncbi.nlm.nih.gov/entrez/query.fcgi?db=pubmed&amp;cmd=Retrieve&amp;dopt=AbstractPlus&amp;list_uids=16951416&amp;query_hl=6&amp;itool=pubmed_docsum">16951416</a></li>
  <li>Seal RL, Gordon SM, Lush MJ, Wright MW, Bruford EA. <strong>genenames.org: the HGNC resources in 2011.</strong> Nucleic Acids Res. 2011 Jan;39(Database issue):D519-9. PMID: <a href="https://www.ncbi.nlm.nih.gov/pubmed/20929869">20929869</a> <a href="/files/PMID20929869.pdf"><strong>PDF</strong></a></li>
</ul>

<h2>Image credits</h2>
<p>Images used in HCOP are either used with permission from the image owner, or are in the public domain.</p>
<ul>
  <li>Species images are taken from Ensembl, see <a href="https://www.ensembl.org/info/about/image_credits.html">here</a> for more details.</li>
  <li>The <a href="http://www.informatics.jax.org/">MGI</a> logo is used with their permission</li>
  <li>The <a href="http://rgd.mcw.edu/">RGD</a> logo is used with their permission</li>
  <li>The <a href="http://zfin.org/">ZFIN</a> logo is used with their permission</li>
  <li>The <a href="https://www.ensembl.org/index.html">Ensembl</a> logo is used with their permission</li>
  <li>The Homologene and NCBI logos are used with permission of the <a href="https://www.ncbi.nlm.nih.gov/">NCBI</a></li>
  <li>The <a href="http://inparanoid.sbc.su.se/cgi-bin/index.cgi">Inparanoid</a> logo is used with their permission</li>
  <li>The <a href="http://omabrowser.org/cgi-bin/gateway.pl">OMA</a> logo is used with their permission</li>
  <li>The <a href="http://orthodb.org">OrthoDB</a> logo is used with their permission</li>
  <li>The <a href="http://www.pantherdb.org/">Panther</a> logo is used with their permission</li>
  <li>The <a href="http://www.treefam.org/">Treefam</a> logo is used with their permission</li>
</ul>