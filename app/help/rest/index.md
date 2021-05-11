---
layout: default-vgnc
title: REST web-service help
description: The HUGO Gene Nomenclature Committee (HGNC) REST web-service is a convenient and quick way of searching and fetching data from our database within a script/program. Users may request results as either XML or JSON making our data easier to parse.
date: 2016-06-14
mod_date: Wednesday, July 29, 2020
author: Kristian Gray
editor: Kristian Gray
published: true
---

<p>The genenames.org REST web-service is a convenient and quick way of searching and fetching data from our database within a script/program. Users may request results as either XML or JSON making our data easier to parse.</p>

<h2>Making a request</h2>
<p>There are three requests that can be made using the genenames.org REST web-service, but all use the same root URL of <a href="http://rest.genenames.org/">http://rest.genenames.org/</a>. The types of request you may use are explained below.</p>

<p><strong>Please only send REST requests at a rate of 10 requests per second</strong> otherwise you may swamp the server and reduce the speed and user experience for all. If we are experiencing higher rates, causing an adverse affect on the service we may IP block the machine and send a 403 error from our servers. If you experience 403 errors please contact us via our <a href="/contact/feedback/">feedback form</a>.</p>

<h3>Types of request</h3>
<h4>info</h4>
<p>The info request (<a href="http://rest.genenames.org/info">http://rest.genenames.org/info</a>) is used to request information about the service rather than fetching any data from the server. The response from info will contain information such as when the data within the server was last updated (lastModified), the number of documents (numDoc), which fields can be queried using <strong>search</strong> and <strong>fetch</strong> (searchableFields) and which fields may be returned by fetch (storedFields). Below is an example of a JSON response and an XML response.</p>
<pre style="background: rgba(238,238,238,0.92); color: #000;"><span style="color: #000; font-weight: bold;">JSON output</span>

{
<span style="color: #093;">"lastModified"</span>: <span style="color: #093;">"2013-12-05T10:09:20.58Z"</span>,
<span style="color: #093;">"numDoc"</span>: <span style="color: #06f;">38760</span>,
<span style="color: #093;">"responseHeader"</span>: {
<span style="color: #093;">"QTime"</span>: <span style="color: #06f;">5</span>,
<span style="color: #093;">"status"</span>: <span style="color: #06f;">0</span>
},
<span style="color: #093;">"searchableFields"</span>: [
<span style="color: #093;">"symbol_report_tag"</span>,
<span style="color: #093;">"vega_id"</span>,
<span style="color: #093;">"locus_group"</span>,
<span style="color: #093;">"alias_symbol"</span>,
<span style="color: #093;">"prev_name"</span>,
<span style="color: #093;">"refseq_accession"</span>,
<span style="color: #093;">"hgnc_id"</span>,
<span style="color: #093;">"entrez_id"</span>,
<span style="color: #093;">"symbol"</span>,
<span style="color: #093;">"name"</span>,
<span style="color: #093;">"mgd_id"</span>,
<span style="color: #093;">"prev_symbol"</span>,
<span style="color: #093;">"alias_name"</span>,
<span style="color: #093;">"status"</span>,
<span style="color: #093;">"locus_type"</span>,
<span style="color: #093;">"rgd_id"</span>,
<span style="color: #093;">"ensembl_gene_id"</span>,
<span style="color: #093;">"mane_select"</span>,
<span style="color: #093;">"ucsc_id"</span>,
<span style="color: #093;">"uniprot_ids"</span>,
<span style="color: #093;">"ena"</span>,
<span style="color: #093;">"ccds_id"</span>
<span style="color: #093;">"curator_notes"</span>
],
<span style="color: #093;">"storedFields"</span>: [
<span style="color: #093;">"symbol_report_tag"</span>,
<span style="color: #093;">"gene_family"</span>,
<span style="color: #093;">"vega_id"</span>,
<span style="color: #093;">"locus_group"</span>,
<span style="color: #093;">"alias_symbol"</span>,
<span style="color: #093;">"_version_"</span>,
<span style="color: #093;">"uuid"</span>,
<span style="color: #093;">"prev_name"</span>,
<span style="color: #093;">"refseq_accession"</span>,
<span style="color: #093;">"mirbase"</span>,
<span style="color: #093;">"lsdb"</span>,
<span style="color: #093;">"gene_family_id"</span>,
<span style="color: #093;">"homeodb"</span>,
<span style="color: #093;">"hgnc_id"</span>,
<span style="color: #093;">"cosmic"</span>,
<span style="color: #093;">"entrez_id"</span>,
<span style="color: #093;">"symbol"</span>,
<span style="color: #093;">"location"</span>,
<span style="color: #093;">"name"</span>,
<span style="color: #093;">"mgd_id"</span>,
<span style="color: #093;">"snornabase"</span>,
<span style="color: #093;">"prev_symbol"</span>,
<span style="color: #093;">"bioparadigms_slc"</span>,
<span style="color: #093;">"orphanet"</span>,
<span style="color: #093;">"alias_name"</span>,
<span style="color: #093;">"date_approved_reserved"</span>,
<span style="color: #093;">"status"</span>,
<span style="color: #093;">"pseudogene.org"</span>,
<span style="color: #093;">"horde_id"</span>,
<span style="color: #093;">"merops"</span>,
<span style="color: #093;">"locus_type"</span>,
<span style="color: #093;">"imgt"</span>,
<span style="color: #093;">"iuphar"</span>,
<span style="color: #093;">"rgd_id"</span>,
<span style="color: #093;">"ensembl_gene_id"</span>,
<span style="color: #093;">"mane_select"</span>,
<span style="color: #093;">"gtrnadb"</span>,
<span style="color: #093;">"agr"</span>,
<span style="color: #093;">"mamit-trnadb"</span>,
<span style="color: #093;">"omim_id"</span>,
<span style="color: #093;">"date_name_changed"</span>,
<span style="color: #093;">"cd"</span>,
<span style="color: #093;">"date_modified"</span>,
<span style="color: #093;">"lncipedia"</span>,
<span style="color: #093;">"ucsc_id"</span>,
<span style="color: #093;">"lncrnadb"</span>,
<span style="color: #093;">"enzyme_id"</span>,
<span style="color: #093;">"uniprot_ids"</span>,
<span style="color: #093;">"intermediate_filament_db"</span>,
<span style="color: #093;">"ena"</span>,
<span style="color: #093;">"ccds_id"</span>,
<span style="color: #093;">"pubmed_id"</span>,
<span style="color: #093;">"date_symbol_changed"</span>
<span style="color: #093;">"curator_notes"</span>
]
}

</pre>

<pre style="background: rgba(238,238,238,0.92); color: #000;"><span style="color: #000; font-weight: bold;">XML output</span>

<span style="color: #333;">&lt;?<span style="font-weight: bold;">xml</span><span style="color: #36c; font-style: italic;"> version</span>=<span style="color: #093;">"1.0"</span><span style="color: #36c; font-style: italic;"> encoding</span>=<span style="color: #093;">"UTF-8"</span>?&gt;</span>
<span style="color: #03c;">&lt;<span style="font-weight: bold;">response</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">lst</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"responseHeader"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">int</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"status"</span>&gt;</span>0<span style="color: #03c;">&lt;/<span style="font-weight: bold;">int</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">int</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"QTime"</span>&gt;</span>6<span style="color: #03c;">&lt;/<span style="font-weight: bold;">int</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">lst</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">result</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"response"</span> <span style="color: #36c; font-style: italic;">numFound</span>=<span style="color: #093;">"1"</span> <span style="color: #36c; font-style: italic;">start</span>=<span style="color: #093;">"0"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">doc</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"lastModified"</span>&gt;</span>2013-12-05T10:09:20.58Z<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">int</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"numDoc"</span>&gt;</span>38760<span style="color: #03c;">&lt;/<span style="font-weight: bold;">int</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">arr</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"searchableFields"</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>symbol_report_tag<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>vega_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>locus_group<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>alias_symbol<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>prev_name<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>refseq_accession<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>hgnc_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>entrez_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>symbol<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>name<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>mgd_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>prev_symbol<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>alias_name<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>status<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>locus_type<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>rgd_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>ensembl_gene_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>mane_select<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>ucsc_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>uniprot_ids<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>ena<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span> 
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>ccds_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>curator_notes<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">arr</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">arr</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"storedFields"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>gene_family<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>vega_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>locus_group<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>alias_symbol<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>_version_<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>uuid<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>prev_name<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>refseq_accession<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>mirbase<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>lsdb<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>gene_family_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>homeodb<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>hgnc_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>cosmic<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>entrez_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>symbol<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>location<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>name<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>mgd_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>snornabase<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>prev_symbol<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>bioparadigms_slc<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>orphanet<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>alias_name<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>date_approved_reserved<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>status<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>pseudogene.org<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>horde_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>merops<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>locus_type<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>imgt<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>iuphar<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>rgd_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>ensembl_gene_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>mane_select<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>gtrnadb<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>agr<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>mamit-trnadb<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>omim_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>date_name_changed<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>cd<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>date_modified<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>lncipedia<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>ucsc_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>lncrnadb<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>enzyme_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>uniprot_ids<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>intermediate_filament_db<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>ena<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>ccds_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>pubmed_id<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>date_symbol_changed<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>curator_notes<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">arr</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">doc</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">result</span>&gt;</span>
<span style="color: #03c;">&lt;/<span style="font-weight: bold;">response</span>&gt;</span>
</pre>

<h4>fetch</h4>
<p>The <strong>fetch</strong> request is the main request to retrieve particular records for the server that will return back all the fields as seen in the "storedFields" section of the <strong>info</strong> response. The <strong>fetch</strong> method requires the user to add the queriable field (as seen in the "searchableFields" section of the <strong>info</strong>) and the query term to the url. As seen below:</p>
<p><a href="http://rest.genenames.org/fetch/symbol/ZNF3">http://rest.genenames.org/fetch/symbol/ZNF3</a></p>
<p><strong>Fetch</strong> will not accept wildcards or multiple queries and will only accept a <code>field/term</code>. This does not mean that only one record will be returned however as it is allowed to ask for all records with an approved symbol (ie <a href="http://rest.genenames.org/fetch/status/Approved" title="http://rest.genenames.org/fetch/status/Approved">http://rest.genenames.org/fetch/status/Approved</a>). Please note that this query will take a longer time to respond and will return a large amount of data (ie 38000 records). If the term contains spaces then the term will have to be quoted with double quotes like "A-kinase anchor protein, 350kDa". The quotes and spaces must be URL encoded so the " needs to be %22 and spaces need to be replaced to %20 which would create a URL like the following:</p>
<p><a href="http://rest.genenames.org/fetch/alias_name/%22A-kinase%20anchor%20protein,%20350kDa%22">http://rest.genenames.org/fetch/alias_name/%22A-kinase%20anchor%20protein,%20350kDa%22</a></p>
<p>Below are examples of a JSON and an XML response:</p>
<pre style="background: rgba(238,238,238,0.92); color: #000;"><span style="color: #000; font-weight: bold;">JSON output</span>

{
<span style="color: #093;">"responseHeader"</span>:{
<span style="color: #093;">"status"</span>:<span style="color: #06f;">0</span>,
<span style="color: #093;">"QTime"</span>:<span style="color: #06f;">0</span>
},
<span style="color: #093;">"response"</span>:{
<span style="color: #093;">"numFound"</span>:<span style="color: #06f;">1</span>,
<span style="color: #093;">"start"</span>:<span style="color: #06f;">0</span>,
<span style="color: #093;">"docs"</span>:[
{
<span style="color: #093;">"hgnc*id"</span>:<span style="color: #093;">"HGNC:13089"</span>,
<span style="color: #093;">"symbol"</span>:<span style="color: #093;">"ZNF3"</span>,
<span style="color: #093;">"name"</span>:<span style="color: #093;">"zinc finger protein 3"</span>,
<span style="color: #093;">"status"</span>:<span style="color: #093;">"Approved"</span>,
<span style="color: #093;">"locus_type"</span>:<span style="color: #093;">"gene with protein product"</span>,
<span style="color: #093;">"prev_name"</span>:[
<span style="color: #093;">"zinc finger protein 3 (A8-51)"</span>
],
<span style="color: #093;">"alias_symbol"</span>:[
<span style="color: #093;">"A8-51"</span>,
<span style="color: #093;">"KOX25"</span>,
<span style="color: #093;">"PP838"</span>,
<span style="color: #093;">"FLJ20216"</span>,
<span style="color: #093;">"HF.12"</span>,
<span style="color: #093;">"Zfp113"</span>
],
<span style="color: #093;">"location"</span>:<span style="color: #093;">"7q22.1"</span>,
<span style="color: #093;">"date_approved_reserved"</span>:<span style="color: #093;">"1989-05-31T00:00:00Z"</span>,
<span style="color: #093;">"date_modified"</span>:<span style="color: #093;">"2013-01-08T00:00:00Z"</span>,
<span style="color: #093;">"date_name_changed"</span>:<span style="color: #093;">"2006-05-05T00:00:00Z"</span>,
<span style="color: #093;">"ena"</span>:[
<span style="color: #093;">"AF027136"</span>
],
<span style="color: #093;">"entrez_id"</span>:<span style="color: #093;">"7551"</span>,
<span style="color: #093;">"mgd_id"</span>:[
<span style="color: #093;">"MGI:1929116"</span>
],
<span style="color: #093;">"cosmic"</span>:<span style="color: #093;">"ZNF3"</span>,
<span style="color: #093;">"refseq_accession"</span>:[
<span style="color: #093;">"NM_017715"</span>
],
<span style="color: #093;">"gene_family"</span>:[
<span style="color: #093;">"Zinc fingers, C2H2-type"</span>
],
<span style="color: #093;">"ensembl_gene_id"</span>:<span style="color: #093;">"ENSG00000166526"</span>,

<span style="color: #093;">"ccds_id"</span>:[
<span style="color: #093;">"CCDS43618"</span>,
<span style="color: #093;">"CCDS43619"</span>
],

<span style="color: #093;">"mane_select"</span>:[
<span style="color: #093;">"NM_001374258.1"</span>,
<span style="color: #093;">"ENST00000644969.2"</span>
],

<span style="color: #093;">"locus_group"</span>:<span style="color: #093;">"protein-coding gene"</span>,
<span style="color: #093;">"omim_id"</span>:<span style="color: #06f;">194510</span>,
<span style="color: #093;">"uniprot_ids"</span>:[
<span style="color: #093;">"P17036"</span>
],
<span style="color: #093;">"ucsc_id"</span>:<span style="color: #093;">"uc003usr"</span>,
<span style="color: #093;">"rgd_id"</span>:[
<span style="color: #093;">"RGD:6489147"</span>
],
<span style="color: #093;">"uuid"</span>:<span style="color: #093;">"9b6b4a19-a70f-4950-9a98-2431423a2a79"</span>,
<span style="color: #093;">"\_version*"</span>:<span style="color: #06f;">1453576064268763138</span>
}
]
}
}

</pre>

<pre style="background: rgba(238,238,238,0.92); color: #000;"><span style="color: #000; font-weight: bold;">XML output</span>

<span style="color: #333;">&lt;?<span style="font-weight: bold;">xml</span><span style="color: #36c; font-style: italic;"> version</span>=<span style="color: #093;">"1.0"</span>?&gt;</span>
<span style="color: #03c;">&lt;<span style="font-weight: bold;">response</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">lst</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"responseHeader"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">int</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"status"</span>&gt;</span>0<span style="color: #03c;">&lt;/<span style="font-weight: bold;">int</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">int</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"QTime"</span>&gt;</span>0<span style="color: #03c;">&lt;/<span style="font-weight: bold;">int</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">lst</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">result</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"response"</span> <span style="color: #36c; font-style: italic;">numFound</span>=<span style="color: #093;">"1"</span> <span style="color: #36c; font-style: italic;">start</span>=<span style="color: #093;">"0"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">doc</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"hgnc_id"</span>&gt;</span>HGNC:13089<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"symbol"</span>&gt;</span>ZNF3<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"name"</span>&gt;</span>zinc finger protein 3<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"status"</span>&gt;</span>Approved<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"locus_type"</span>&gt;</span>gene with protein product<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">arr</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"prev_name"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>zinc finger protein 3 (A8-51)<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">arr</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">arr</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"alias_symbol"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>A8-51<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>KOX25<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>PP838<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>FLJ20216<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>HF.12<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>Zfp113<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">arr</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"location"</span>&gt;</span>7q22.1<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">date</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"date_approved_reserved"</span>&gt;</span>1989-05-31T00:00:00Z<span style="color: #03c;">&lt;/<span style="font-weight: bold;">date</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">date</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"date_modified"</span>&gt;</span>2013-01-08T00:00:00Z<span style="color: #03c;">&lt;/<span style="font-weight: bold;">date</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">date</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"date_name_changed"</span>&gt;</span>2006-05-05T00:00:00Z<span style="color: #03c;">&lt;/<span style="font-weight: bold;">date</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">arr</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"ena"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>AF027136<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">arr</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"entrez_id"</span>&gt;</span>7551<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">arr</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"mgd_id"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>MGI:1929116<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">arr</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"cosmic"</span>&gt;</span>ZNF3<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">arr</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"refseq_accession"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>NM_017715<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">arr</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">arr</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"gene_family"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>Zinc fingers, C2H2-type<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">arr</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"ensembl_gene_id"</span>&gt;</span>ENSG00000166526<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">arr</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"ccds_id"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>CCDS43618<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>CCDS43619<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
<span style="color: #03c;">&lt;<span style="font-weight: bold;">arr</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"mane_select"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>NM_001374258.1<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>ENST00000644969.2<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">arr</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"locus_group"</span>&gt;</span>protein-coding gene<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">int</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"omim_id"</span>&gt;</span>194510<span style="color: #03c;">&lt;/<span style="font-weight: bold;">int</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">arr</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"uniprot_ids"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>P17036<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">arr</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"ucsc_id"</span>&gt;</span>uc003usr<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">arr</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"rgd_id"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span>&gt;</span>RGD:6489147<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">arr</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"uuid"</span>&gt;</span>e14b1f27-688c-48a3-ad48-bcb8b046ca27<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">long</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"_version_"</span>&gt;</span>1453576069925830657<span style="color: #03c;">&lt;/<span style="font-weight: bold;">long</span>&gt;</span><span style="color: #03c;">&lt;/<span style="font-weight: bold;">doc</span>&gt;</span>
 <span style="color: #03c;">&lt;/<span style="font-weight: bold;">result</span>&gt;</span>
<span style="color: #03c;">&lt;/<span style="font-weight: bold;">response</span>&gt;</span>
</pre>

<h4>search</h4>
<p>The <strong>search</strong>&nbsp;request is more powerful than <strong>fetch</strong> for querying the database, but <strong>search</strong> will only returns the fields hgnc_id, symbol and score. This is because this tool is mainly intended to query the server to find possible entries of interest or to check data (such as your own symbols) rather than to fetch information about the genes. If you want to retrieve all the data for a set of genes from the search result, the user could use the hgnc_id returned by&nbsp;<strong>search</strong>&nbsp;to then fire off a <strong>fetch</strong> request by hgnc_id.&nbsp;<strong>Search</strong>request URLs can be very similar to the <strong>fetch</strong> request URL by substituting /fetch/ with /search/ like so:</p>
<p><a href="http://rest.genenames.org/search/symbol/ZNF3">http://rest.genenames.org/search/symbol/ZNF3</a></p>
<p>The above is a simple query to search the server for records that have a symbol named ZNF3. Search can do more powerful request then just a simple look up on a field as seen in the examples below:</p>
<table class="table">
  <thead>
   <tr>
    <th>Search example</th>
    <th>Note</th>
   </tr>
  </thead>
  <tbody>
  <tr>
   <td><a href="http://rest.genenames.org/search/BRAF">http://rest.genenames.org/search/BRAF</a></td>
   <td>Search all <a href="#searchable_field">searchable fields</a> for the term BRAF</td>
  </tr>
  <tr>
   <td><a href="http://rest.genenames.org/search/symbol/ZNF*">http://rest.genenames.org/search/symbol/ZNF*</a></td>
   <td>Return all records that have symbols that start with ZNF</td>
  </tr>
  <tr>
   <td><a href="http://rest.genenames.org/search/symbol/ZNF?">http://rest.genenames.org/search/symbol/ZNF?</a></td>
   <td>Return all records that have symbols that start with ZNF with and includes an extra character after ZNF ie ZNF3 but not ZNF12</td>
  </tr>
  <tr>
   <td><a href="http://rest.genenames.org/search/symbol:ZNF3">http://rest.genenames.org/search/symbol:ZNF3</a></td>
   <td>An alternative form of http://rest.genenames.org/search/symbol/ZNF3</td>
  </tr>
  <tr>
   <td><a href="http://rest.genenames.org/search/symbol:ZNF*+AND+status:Approved">http://rest.genenames.org/search/symbol:ZNF*+AND+status:Approved</a></td>
   <td>Return all records that have symbols that start with ZNF which have been approved by the HGNC</td>
  </tr>
  <tr>
   <td><a href="http://rest.genenames.org/search/symbol:ZNF3+OR+ZNF12">http://rest.genenames.org/search/symbol:ZNF3+OR+ZNF12</a></td>
   <td>Return ZNF3 and ZNF12</td>
  </tr>
  <tr>
   <td><a href="http://rest.genenames.org/search/symbol:ZNF*+NOT+status:Approved">http://rest.genenames.org/search/symbol:ZNF*+NOT+status:Approved</a></td>
   <td>Return all records that have symbols that start with ZNF which are not approved (ie entry withdrawn)</td>
  </tr>
  </tbody>
 </table>
 <p>If a phrase (ie multiple words) is used as within a search term, the term will have to be double quoted and URL encoded. For example the term "Entry withdrawn" would become %22Entry%20withdrawn%22 and so an alternative to the last example within the table above would be <a href="http://rest.genenames.org/search/symbol:ZNF*+AND+status:%22Entry%20withdrawn%22">http://rest.genenames.org/search/symbol:ZNF*+AND+status:%22Entry%20withdrawn%22</a></p>
 <p>See the <a href="/help/search#Advanced_search">Advanced search</a> topic in the search help page for more information about searching.</p>
 <p>Below are examples of a JSON and an XML response for the query&nbsp;<a href="http://rest.genenames.org/search/name:%22MAP%20kinase%20interacting%22+AND+locus_type:%22gene%20with%20protein%20product%22">http://rest.genenames.org/search/name:%22MAP%20kinase%20interacting%22+AND+locus_type:%22gene%20with%20protein%20product%22</a>:</p>
 <pre style="background: rgba(238,238,238,0.92); color: #000;"><strong>JSON output</strong>

{
<span style="color: #093;">"responseHeader"</span>:{
<span style="color: #093;">"status"</span>:<span style="color: #06f;">0</span>,
<span style="color: #093;">"QTime"</span>:<span style="color: #06f;">1</span>
},
<span style="color: #093;">"response"</span>:{
<span style="color: #093;">"numFound"</span>:<span style="color: #06f;">2</span>,
<span style="color: #093;">"start"</span>:<span style="color: #06f;">0</span>,
<span style="color: #093;">"maxScore"</span>:<span style="color: #06f;">5.930616</span>,
<span style="color: #093;">"docs"</span>:[
{
<span style="color: #093;">"hgnc_id"</span>:<span style="color: #093;">"HGNC:7110</span>",
<span style="color: #093;">"symbol"</span>:<span style="color: #093;">"MKNK1"</span>,
<span style="color: #093;">"score"</span>:<span style="color: #06f;">5.930616</span>
},
{
<span style="color: #093;">"hgnc_id"</span>:<span style="color: #093;">"HGNC:7111"</span>,
<span style="color: #093;">"symbol"</span>:<span style="color: #093;">"MKNK2"</span>,
<span style="color: #093;">"score"</span>:<span style="color: #06f;">5.930616</span>
}
]
}
}

</pre>

<pre style="background: rgba(238,238,238,0.92); color: #000;"><strong>XML output</strong>

<span style="color: #333;">&lt;?<span style="font-weight: bold;">xml</span><span style="color: #36c; font-style: italic;"> version</span>=<span style="color: #093;">"1.0"</span>?&gt;</span>
<span style="color: #03c;">&lt;<span style="font-weight: bold;">response</span>&gt;</span>
<span style="color: #03c;">&lt;<span style="font-weight: bold;">lst</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"responseHeader"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">int</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"status"</span>&gt;</span>0<span style="color: #03c;">&lt;/<span style="font-weight: bold;">int</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">int</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"QTime"</span>&gt;</span>1<span style="color: #03c;">&lt;/<span style="font-weight: bold;">int</span>&gt;</span>
<span style="color: #03c;">&lt;/<span style="font-weight: bold;">lst</span>&gt;</span>
<span style="color: #03c;">&lt;<span style="font-weight: bold;">result</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"response"</span> <span style="color: #36c; font-style: italic;">numFound</span>=<span style="color: #093;">"2"</span> <span style="color: #36c; font-style: italic;">start</span>=<span style="color: #093;">"0"</span> <span style="color: #36c; font-style: italic;">maxScore</span>=<span style="color: #093;">"5.930616"</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">doc</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"hgnc_id"</span>&gt;</span>HGNC:7110<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"symbol"</span>&gt;</span>MKNK1<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">float</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"score"</span>&gt;</span>5.930616<span style="color: #03c;">&lt;/<span style="font-weight: bold;">float</span>&gt;</span><span style="color: #03c;">&lt;/<span style="font-weight: bold;">doc</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">doc</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"hgnc_id"</span>&gt;</span>HGNC:7111<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">str</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"symbol"</span>&gt;</span>MKNK2<span style="color: #03c;">&lt;/<span style="font-weight: bold;">str</span>&gt;</span>
 <span style="color: #03c;">&lt;<span style="font-weight: bold;">float</span> <span style="color: #36c; font-style: italic;">name</span>=<span style="color: #093;">"score"</span>&gt;</span>5.930616<span style="color: #03c;">&lt;/<span style="font-weight: bold;">float</span>&gt;</span><span style="color: #03c;">&lt;/<span style="font-weight: bold;">doc</span>&gt;</span>
<span style="color: #03c;">&lt;/<span style="font-weight: bold;">result</span>&gt;</span>
<span style="color: #03c;">&lt;/<span style="font-weight: bold;">response</span>&gt;</span>

</pre>

<h3>Content type</h3>
<p>As you may have worked out from the earlier sections there are two result formats you can request from the server (more may follow in future) which are JSON and XML. As with most REST APIs you select your result format by sending a header containing an <strong>Accept</strong>&nbsp;within your request. If you are using a web browser such as safari or firefox the browser will send an Accept:text/xml within the header (the REST servers default type) so browsers will always return XML. Using a command line tool or your own program/script you can select the output format by setting the Accept as part of your request header. Below is an example of setting the <strong>Accept</strong> <code>content-type</code> and requesting info using <code>curl</code>:</p>
<pre style="background: rgba(238,238,238,0.92); color: #000;">curl -H<span style="color: #093;">"Accept:application/json"</span> <a href="http://rest.genenames.org/info" title="http://rest.genenames.org/info">http://rest.genenames.org/info</a>
</pre>
<p>Below is a table of content types that the server can return:</p>
<table class="table">
 <thead>
  <tr>
   <th >Format</th>
   <th >Content-type</th>
   <th >Note</th>
  </tr>
 </thead>
 <tbody>
 <tr>
  <td>XML</td>
  <td>text/xml</td>
  <td>The XML returned using this content-type is indented and on multiple lines so that the XML can be read by users easily. XML can be easily parsed by many programming lanuages using pre-existing modules/packages. If your client sends an Accept:*/* with a request header then it will be this content-type that will be used.</td>
 </tr>
 <tr>
  <td>JSON</td>
  <td>application/json</td>
  <td><span>JavaScript compatible generic text based serialisation format. Supported by many programming languages. This type will not be easy to read by users as the text is condensed to one line with unnecessary spaces removed, but is our recommended type for parsing within a program/script.</span></td>
 </tr>
 </tbody>
</table>
<h3>Searchable fields</h3>
<p>Below is a definition list containing the fields that can be used to <strong>fetch</strong> and <strong>search</strong> records found on our server with example URLs for each field.</p>
<dl class="group-spaced">
 <dt id="alias_name"><strong>alias_name</strong></dt>
 <dd><span>Other names used to refer to this gene</span>&nbsp;as seen in the "<a href="/help/symbol-report#alias_names" target="_blank">Alias names</a>" field in the gene symbol report.</dd>
 <dd><a href="http://rest.genenames.org/search/alias_name/%22A-kinase%20anchor%20protein,%20350kDa%22">http://rest.genenames.org/search/alias_name/%22A-kinase%20anchor%20protein,%20350kDa%22</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="alias_symbol"><strong>alias_symbol</strong></dt>
 <dd><span>Other symbols used to refer to this gene</span>as seen in the "<a href="/help/symbol-report#alias_syms" target="_blank">Alias symbols</a>" field in the gene symbol report.</dd>
 <dd><a href="http://rest.genenames.org/search/alias_symbol/BRAF1">http://rest.genenames.org/search/alias_symbol/BRAF1</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="ccds_id"><strong>ccds_id</strong></dt>
 <dd><a href="https://www.ncbi.nlm.nih.gov/CCDS">Consensus CDS</a>&nbsp;ID. This field may be found within the "<a href="/help/symbol-report#sequences" target="_blank">Nucleotide resources</a>" section of the gene symbol report.</dd>
 <dd><a href="http://rest.genenames.org/search/ccds_id/CCDS5863">http://rest.genenames.org/search/ccds_id/CCDS5863</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="ccds_id"><strong>curator_notes</strong></dt>
 <dd>This field contains additional information related to the entry that has been manually added by an HGNC curator as seen in the "<a href="/help/symbol-report#curator_notes" target="_blank">Curator notes</a>" field in the gene symbol report.</dd>
 <dd><a href="http://rest.genenames.org/search/curator_notes/functional">http://rest.genenames.org/search/curator_notes/functional</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="ena"><strong>ena</strong></dt>
 <dd><a href="http://www.insdc.org">International Nucleotide Sequence Database Collaboration</a> (<a href="https://www.ncbi.nlm.nih.gov/genbank/">GenBank</a>, <a href="https://www.ebi.ac.uk/ena/">ENA</a> and <a href="http://www.ddbj.nig.ac.jp/">DDBJ</a>)<span>&nbsp;accession number(s)</span>. Found within the "<a href="/help/symbol-report#sequences" target="_blank">Nucleotide resources</a>" section of the gene symbol report.</dd>
 <dd><a href="http://rest.genenames.org/search/ena/M95712">http://rest.genenames.org/search/ena/M95712</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="ensembl_gene_id"><strong>ensembl_gene_id</strong></dt>
 <dd><a href="https://www.ensembl.org/">Ensembl</a>&nbsp;gene ID. Found within the "<a href="/help/symbol-report#gene" target="_blank">Gene resources</a>" section of the gene symbol report.</dd>
 <dd><a href="https://rest.genenames.org/search/ensembl_gene_id/ENSG00000157764">https://rest.genenames.org/search/ensembl_gene_id/ENSG00000157764</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="entrez_id"><strong>entrez_id</strong></dt>
 <dd><a href="https://www.ncbi.nlm.nih.gov/gene">Entrez gene</a>&nbsp;ID. Found within the "<a href="/help/symbol-report#gene" target="_blank">Gene resources</a>" section of the gene symbol report.</dd>
 <dd><a href="https://rest.genenames.org/search/entrez_id/673">https://rest.genenames.org/search/entrez_id/673</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="hgnc_id"><strong>hgnc_id</strong></dt>
 <dd><a href="/help/symbol-report" target="_blank">HGNC ID</a>. <span>A unique ID created by the HGNC for every approved symbol</span>.</dd>
 <dd><a href="https://rest.genenames.org/search/hgnc_id/1097">https://rest.genenames.org/search/hgnc_id/1097</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="locus_group"><strong>locus_group</strong></dt>
 <dd><span>A group name for a set of related locus types as defined by the HGNC (e.g. non-coding RNA)</span>.</dd>
 <dd><a href="http://rest.genenames.org/search/locus_group/%22non-coding%20RNA%22">http://rest.genenames.org/search/locus_group/\%22non-coding%20RNA%22</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="locus_type"><strong>locus_type</strong></dt>
 <dd>The <a href="/help/symbol-report" target="_blank">locus type</a>&nbsp;as defined by the HGNC <span>(e.g. RNA, transfer)</span>.</dd>
 <dd><a href="http://rest.genenames.org/search/locus_type/%22RNA,%20long%20non-coding%22">http://rest.genenames.org/search/locus_type/%22RNA,%20long%20non-coding%22</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="mane_select"><strong>mane_select</strong></dt>
 <dd><a href="https://www.ncbi.nlm.nih.gov/refseq/MANE/">MANE Select</a>&nbsp;nucleotide accession with version (i.e. NCBI RefSeq or Ensembl transcript ID and version). Found within the "<a href="/help/symbol-report#homologs" target="_blank">Nucleotide resources</a>" section of the gene symbol report e.g. NM_001374258.1 or ENST00000644969.2</dd>
 <dd><a href="http://rest.genenames.org/search/mane_select/%22NM_001374258.1%22">http://rest.genenames.org/search/locus_type/%22RNA,%20long%20non-coding%22</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="mgd_id"><strong>mgd_id</strong></dt>
 <dd><a href="http://www.informatics.jax.org/">Mouse genome informatics</a>&nbsp;database ID. Found within the "<a href="/help/symbol-report#homologs" target="_blank">Homologs</a>" section of the gene symbol report.</dd>
 <dd><a href="http://rest.genenames.org/search/mgd_id/%22MGI:88190%22">http://rest.genenames.org/search/mgd_id/%22MGI:88190%22</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="name"><strong>name</strong></dt>
 <dd>HGNC approved name for the gene. Equates to the "<a href="/help/symbol-report#app_name" target="_blank">Approved name</a>" field within the gene symbol report.</dd>
 <dd><a href="http://rest.genenames.org/search/name/%22zinc%20finger%20protein%20536%22">http://rest.genenames.org/search/name/%22zinc%20finger%20protein%20536%22</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="prev_name"><strong>prev_name</strong></dt>
 <dd><span>Gene names previously approved by the HGNC for this gene</span>. Equates to the "<a href="/help/symbol-report#prev_names" target="_blank">Previous names</a>" field within the gene symbol report.</dd>
 <dd><a href="http://rest.genenames.org/search/prev_name/%22solute%20carrier%20family%205%20(choline%20transporter),%20member%207%22">http://rest.genenames.org/search/prev_name/%22solute%20carrier%20family%205%20(choline%20transporter),%20member%207%22</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="prev_symbol"><strong>prev_symbol</strong></dt>
 <dd><span>Symbols previously approved by the HGNC for this gene</span>. Equates to the "<a href="/help/symbol-report#prev_syms" target="_blank">Previous symbols</a>" field within the gene symbol report.</dd>
 <dd><a href="http://rest.genenames.org/search/prev_symbol/RN5S49">http://rest.genenames.org/search/prev_symbol/RN5S49</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="refseq_accession"><strong>refseq_accession</strong></dt>
 <dd><a href="https://www.ncbi.nlm.nih.gov/refseq">RefSeq</a>&nbsp;nucleotide accession. This field may be found within the "<a href="/help/symbol-report#sequences" target="_blank">Nucleotide resources</a>" section of the gene symbol report.</dd>
 <dd><a href="https://rest.genenames.org/search/refseq_accession/NM_033360">https://rest.genenames.org/search/refseq_accession/NM_033360</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="rgd_id"><strong>rgd_id</strong></dt>
 <dd><a href="http://rgd.mcw.edu/">Rat genome database</a>&nbsp;gene ID. Found within the "<a href="/help/symbol-report#homologs" target="_blank">Homologs</a>" section of the gene symbol report.</dd>
 <dd><a href="http://rest.genenames.org/search/rgd_id/%22RGD:2981%22">http://rest.genenames.org/search/rgd_id/%22RGD:2981%22</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="status"><strong>status</strong></dt>
 <dd><span>Status of the symbol report, which can be either "Approved" or "Entry Withdrawn".</span></dd>
 <dd><a href="http://rest.genenames.org/search/status/Approved">http://rest.genenames.org/search/status/Approved</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="symbol"><strong>symbol</strong></dt>
 <dd>The HGNC approved gene symbol. Equates to the "<a href="/help/symbol-report#app_sym" target="_blank">Approved symbol</a>" field within the gene symbol report.</dd>
 <dd><a href="http://rest.genenames.org/search/symbol/KLF4">http://rest.genenames.org/search/symbol/KLF4</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="symbol_report_tag"><strong>symbol_report_tag</strong></dt>
 <dd>The tag that may appear next to the title of the symbol report. The tag can be "Ambigous" for ambiguous locus type genes, "Placeholder symbol" and "Stable symbol". The tag is case sensitive so please use an uppercase letter at the beginning as seen in the previous sentence</dd>
 <dd><a href="http://rest.genenames.org/search/symbol_report_tag/Ambiguous">http://rest.genenames.org/search/symbol_report_tag/Ambiguous</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="ucsc_id"><strong>ucsc_id</strong></dt>
 <dd><a href="http://genome.cse.ucsc.edu/">UCSC</a>&nbsp;gene ID. Found within the "<a href="/help/symbol-report#gene" target="_blank">Gene resources</a>" section of the gene symbol report.</dd>
 <dd><a href="http://rest.genenames.org/search/ucsc_id/%22uc001rgp%22">http://rest.genenames.org/search/ucsc_id/%22uc001rgp%22</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="uniprot_ids"><strong>uniprot_ids</strong></dt>
 <dd><a href="http://www.uniprot.org/">UniProt</a>&nbsp;protein accession. Found within the "<a href="/help/symbol-report#protein" target="_blank">Protein resources</a>" section of the gene symbol report.</dd>
 <dd><a href="http://rest.genenames.org/search/uniprot_ids/P00568">http://rest.genenames.org/search/uniprot_ids/P00568</a></dd>
 <dd></dd>
 <dd></dd>
 <dt id="vega_id"><strong>vega_id</strong></dt>
 <dd><a href="http://vega.sanger.ac.uk/">Vega</a>&nbsp;gene ID. Found within the "<a href="/help/symbol-report#gene" target="_blank">Gene resources</a>" section of the gene symbol report.</dd>
 <dd><a href="http://rest.genenames.org/search/vega_id/OTTHUMG00000020722">http://rest.genenames.org/search/vega_id/OTTHUMG00000020722</a></dd>
 <dd></dd>
 <dd></dd>
</dl>

<h3>Stored fields</h3>
<p>The definition list below shows all the fields that could possibly be returned within a <strong>fetch</strong> request and an example of a linking URL that would use the data within the field. Results of a <strong>search</strong> request will only contain hgnc_id, symbol and score fields per document.</p>

<dl class="group-spaced">
 <dt><strong>agr (string)</strong></dt>
 <dd>The <a href="https://www.alliancegenome.org/">Alliance of Genomic Resources</a> HGNC ID for the Human gene page within the resource. Use this ID to link to the resource as seen in the example below</dd>
 <dd>https://www.alliancegenome.org/gene/&lt;AGR HGNC ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>alias_name (string array)</strong></dt>
 <dd>See <a href="#alias_name">alias_name</a> within the searchable fields for the definition</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>alias_symbol<strong>&nbsp;(string array)</strong></strong></dt>
 <dd>See <a href="#alias_symbol">alias_symbol</a> within the searchable fields for the definition</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>bioparadigms_slc (string)</strong></dt>
 <dd>Symbol used to link to the <a href="http://www.bioparadigms.org/slc/intro.htm">SLC tables</a> database at bioparadigms.org for the gene</dd>
 <dd>http://slc.bioparadigms.org/protein?GeneName=&lt;SYMBOL&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>ccds_id&nbsp;<strong>&nbsp;(string array)</strong></strong></dt>
 <dd>See <a href="#ccds_id">ccds_id</a> within the searchable fields for the definition</dd>
 <dd>https://www.ncbi.nlm.nih.gov/CCDS/CcdsBrowse.cgi?REQUEST=CCDS&amp;DATA=&lt;CCDS ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>cd (string)</strong></dt>
 <dd>Symbol used within the <a href="http://www.hcdm.org">Human Cell Differentiation Molecule database</a> for the gene</dd>
 <dd>http://www.hcdm.org/index.php?option=com_molecule&amp;cdnumber=&lt;SYMBOL&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>cosmic (string)</strong></dt>
 <dd>Symbol used within the <a href="http://www.sanger.ac.uk/genetics/CGP/cosmic/">Catalogue of somatic mutations in cancer</a> for the gene</dd>
 <dd>http://cancer.sanger.ac.uk/cosmic/gene/overview?ln=&lt;SYMBOL&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>curator_notes<strong>&nbsp;(string array)</strong></strong></dt>
 <dd>See <a href="#curator_notes">curator_notes</a> within the searchable fields for the definition</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>date_approved_reserved (date)</strong></dt>
 <dd><span>The date the entry was first approved.</span></dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>date_modified (date)</strong></dt>
 <dd>Date the entry was last modified.</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>date_name_changed (date)</strong></dt>
 <dd>The date the gene <a href="#name">name</a> was last changed.</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>date_symbol_changed (date)</strong></dt>
 <dd>The date the gene <a href="#symbol">symbol</a> was last changed.</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>ena (string array)</strong></dt>
 <dd>See <a href="#ena">ena</a> within the searchable fields for the definition</dd>
 <dd>https://www.ebi.ac.uk/ena/data/view/&lt;ENA ACCESSION&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>ensembl_gene_id (string)</strong></dt>
 <dd>See <a href="#ensembl_gene_id">ensembl_gene_id</a> within the searchable fields for the definition</dd>
 <dd>https://www.ensembl.org/Homo_sapiens/Gene/Summary?g=&lt;ENSEMBL GENE ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>entrez_id (string)</strong></dt>
 <dd>See <a href="#entrez_id">entrez_id</a> within the searchable fields for the definition</dd>
 <dd>https://www.ncbi.nlm.nih.gov/gene/&lt;ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>enzyme_id (string array)</strong></dt>
 <dd><a href="http://enzyme.expasy.org">ENZYME</a> EC accession number</dd>
 <dd>http://enzyme.expasy.org/EC/&lt;EC ACCESSION NUMBER&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>gene_family (string array)</strong></dt>
 <dd><a href="/data/genegroup/">HGNC gene group</a> names to which the gene belongs.</dd>
 <dd></dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>gene_family_id (int array)</strong></dt>
 <dd><a href="/data/genegroup/">HGNC gene group</a> ID to which the gene belongs.</dd>
 <dd>/data/genegroup/#!/group/&lt;ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>gtrnadb (string)</strong></dt>
 <dd>The <a href="http://gtrnadb.ucsc.edu/">GtRNAdb</a> ID to which the gene belongs. This will only appear if the gene is a tRNA.</dd>
 <dd>http://gtrnadb.ucsc.edu/genomes/eukaryota/Hsapi38/genes/&lt;gtrnadb&gt;.html</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>hgnc_id (string)</strong></dt>
 <dd>See <a href="#hgnc_id">hgnc_id</a> within the searchable fields for the definition</dd>
 <dd>/data/gene-symbol-report/#!/hgnc_id/&lt;HGNC ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>homeodb (int)</strong></dt>
 <dd><a href="http://homeodb.cbi.pku.edu.cn">Homeobox Database</a> ID</dd>
 <dd>http://homeodb.cbi.pku.edu.cn/gene_info.get?id=&lt;ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>horde_id (string)</strong></dt>
 <dd>Symbol used within <a href="http://genome.weizmann.ac.il/horde/">HORDE</a> for the gene</dd>
 <dd>http://genome.weizmann.ac.il/horde/card/index/symbol:&lt;SYMBOL&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>imgt (string)</strong></dt>
 <dd>Symbol used within <a href="http://www.imgt.org">international ImMunoGeneTics information system</a></dd>
 <dd><a href="http://www.imgt.org"></a>http://www.imgt.org/IMGT_GENE-DB/GENElect?query=2+&lt;SYMBOL&gt;&amp;species=Homo+sapiens</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>intermediate_filament_db (string)</strong></dt>
 <dd>ID used to link to the <a href="http://www.interfil.org">Human Intermediate Filament Database</a></dd>
 <dd><a href="http://www.interfil.org"></a>http://www.interfil.org/details.php?id=&lt;ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>iuphar (string)</strong></dt>
 <dd>The objectId used to link to the <a href="http://www.guidetopharmacology.org/">IUPHAR/BPS Guide to PHARMACOLOGY</a> database. To link to IUPHAR/BPS Guide to PHARMACOLOGY database only use the number (only use 1 from the result objectId:1) in the example URL</dd>
 <dd>http://www.guidetopharmacology.org/GRAC/ObjectDisplayForward?objectId=&lt;ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>lncipedia (string)</strong></dt>
 <dd>The <a href="https://lncipedia.org/">LNCipedia</a> ID to which the gene belongs. This will only appear if the gene is a long non-coding RNA.</dd>
 <dd>https://lncipedia.org/db/gene/&lt;lncipedia&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>lncrnadb (string)</strong></dt>
 <dd><a href="http://www.lncrnadb.org">lncRNA Database</a> ID</dd>
 <dd>http://www.lncrnadb.org/&lt;ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>location (string)</strong></dt>
 <dd>Cytogenetic location of the gene (e.g. <span>2q34</span>).</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>locus_group (string)</strong></dt>
 <dd>See <a href="#locus_group">locus_group</a> within the searchable fields for the definition</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>locus_type (string)</strong></dt>
 <dd>See <a href="#locus_type">locus_type</a> within the searchable fields for the definition</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>lsdb (string array)</strong></dt>
 <dd>The name of the <a href="http://www.hgvs.org/dblist/glsdb.html">Locus Specific Mutation Database</a> and URL for the gene separated by a | character</dd>
 <dd>eg Mutations of the ATP-binding Cassette Transporter Retina|http://www.retina-international.org/files/sci-news/abcrmut.htm</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>mamit-trnadb (int)</strong></dt>
 <dd>ID to link to the <a href="http://mamit-trna.u-strasbg.fr/Summary.asp">Mamit-tRNA</a> database</dd>
 <dd>http://mamit-trna.u-strasbg.fr/mutations.asp?idAA=&lt;ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>mane_select&nbsp;<strong>&nbsp;(string array)</strong></strong></dt>
 <dd>See <a href="#mane_select">mane_select</a> within the searchable fields for the definition</dd>
 <dd></dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>merops (string)</strong></dt>
 <dd>ID used to link to the <a href="https://www.ebi.ac.uk/merops/">MEROPS</a> peptidase database</dd>
 <dd>https://www.ebi.ac.uk/merops/cgi-bin/pepsum?id=&lt;ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>mgd_id (string array)</strong></dt>
 <dd>See <a href="#mgd_id">mgd_id</a> within the searchable fields for the definition</dd>
 <dd>http://www.informatics.jax.org/marker/&lt;MGD ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>mirbase (string)</strong></dt>
 <dd><a href="http://www.mirbase.org">miRBase</a> ID</dd>
 <dd>http://www.mirbase.org/cgi-bin/mirna_entry.pl?acc=&lt;ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>name (string)</strong></dt>
 <dd>See <a href="#name">name</a> within the searchable fields for the definition</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>omim_id (int array)</strong></dt>
 <dd><a href="http://www.omim.org">Online Mendelian Inheritance in Man (OMIM)</a> ID</dd>
 <dd>http://www.omim.org/entry/&lt;ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>orphanet (int)</strong></dt>
 <dd><a href="http://www.orpha.net">Orphanet</a> ID</dd>
 <dd>http://www.orpha.net/consor/cgi-bin/OC_Exp.php?Lng=GB&amp;Expert=&lt;ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>prev_name (string array)</strong></dt>
 <dd>See <a href="#prev_name">prev_name</a> within the searchable fields for the definition</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>prev_symbol (string array)</strong></dt>
 <dd>See <a href="#prev_symbol">prev_symbol</a> within the searchable fields for the definition</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>pseudogene.org (string)</strong></dt>
 <dd><a href="http://www.pseudogene.org">Pseudogene.org</a> ID</dd>
 <dd>http://tables.pseudogene.org/&lt;ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>pubmed_id (long array)</strong></dt>
 <dd><a href="https://www.ncbi.nlm.nih.gov/pubmed">Pubmed</a> and <a href="http://europepmc.org">Europe Pubmed Central</a> PMIDs</dd>
 <dd>https://www.ncbi.nlm.nih.gov/pubmed/&lt;PMID&gt; and&nbsp;https://europepmc.org/search/?page=1&amp;query=&lt;PMID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>refseq_accession (string array)</strong></dt>
 <dd>See <a href="#refseq_accession">refseq_accession</a> within the searchable fields for the definition</dd>
 <dd>https://www.ncbi.nlm.nih.gov/nuccore/&lt;REFSEQ ACCESSION&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>rgd_id (string array)</strong></dt>
 <dd>See <a href="#rgd_id">rgd_id</a> within the searchable fields for the definition. To use the ID to link to RGD remove "RGD:" from the ID</dd>
 <dd>http://rgd.mcw.edu/rgdweb/report/gene/main.html?id=&lt;RGD ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>snornabase (string)</strong></dt>
 <dd><a href="http://www-snorna.biotoul.fr/">snoRNABase</a> ID</dd>
 <dd>https://www-snorna.biotoul.fr//plus.php?snoid=&lt;ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>status (string)</strong></dt>
 <dd>See <a href="#status">status</a> within the searchable fields for the definition</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>symbol (string)</strong></dt>
 <dd>See <a href="#symbol">symbol</a> within the searchable fields for the definition</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>symbol_report_tag (string)</strong></dt>
 <dd>See <a href="#symbol_report_tag">symbol_report_tag</a> within the searchable fields for the definition</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>ucsc_id (string)</strong></dt>
 <dd>See <a href="#ucsc_id">ucsc_id</a> within the searchable fields for the definition</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>uniprot_ids (string array)</strong></dt>
 <dd>See <a href="#uniprot_ids">uniprot_ids</a> within the searchable fields for the definition</dd>
 <dd>http://www.uniprot.org/uniprot/&lt;UNIPROT ID&gt;</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>uuid (string)</strong></dt>
 <dd>Unique ID held within the search server</dd>
 <dd></dd>
 <dd></dd>
 <dt><strong>vega_id (string)</strong></dt>
 <dd>See <a href="#vega_id">vega_id</a> within the searchable fields for the definition</dd>
 <dd>http://vega.sanger.ac.uk/Homo_sapiens/Gene/Sequence?db=core;g=&lt;VEGA GENE ID&gt;</dd>
</dl>

<h2>Response codes</h2>
<p><span>Our REST service responds to requests using standard&nbsp;</span><a href="http://en.wikipedia.org/wiki/List_of_HTTP_status_codes">HTTP status codes</a><span>&nbsp;which should be used to programatically detect when a request has succeeded or failed. Look for a response code of 200&nbsp;</span><span>as the mark of a successful request. Below are all the possible response code the REST service may return.</span></p>
<table class="table">
 <thead>
 <tr>
  <th>Response code</th>
  <th>Name</th>
  <th>Notes</th>
 </tr>
 </thead>
 <tbody>
 <tr>
  <td>200</td>
  <td>OK</td>
  <td>Successful request.</td>
 </tr>
 <tr>
  <td>400</td>
  <td>Bad Request</td>
  <td>Occurs if the user has passed an incorrect URL format or used a field that does not exist. <span style="white-space: pre;"></span></td>
 </tr>
 <tr>
  <td>404</td>
  <td>Not Found</td>
  <td>Type of request does not exist. Must be an info, fetch or search.</td>
 </tr>
 <tr>
  <td>415</td>
  <td>Unsupported Media Type</td>
  <td>Incorrect content-type in Accept within the request header.</td>
 </tr>
 <tr>
  <td>500</td>
  <td>Internal Server Error</td>
  <td>Error within the program that runs the service. If you see this response code please send us an email explaining when you ran the query and the nature of the request. <span style="white-space: pre;"></span></td>
 </tr>
 <tr>
  <td>503</td>
  <td>Service Unavailable</td>
  <td>REST service temporarily unavailable.&nbsp;</td>
 </tr>
 </tbody>
</table>

<h2>Examples</h2>
<p>The REST service can be used by many clients and many programming languages. Below you will find several examples of using the REST service which we hope will help you develop your own program/script. It is important to check the response code to see if the request was successful (ie response code 200).</p>

<h3>Query our REST API with prewritten code by the HGNC</h3>
<p>We have created a perl script which will return tab separated tabular data containing HGNC gene information for each gene ID specified in the user provided file. The script is call <a href="https://github.com/HGNC/get-gene-info">get-gene-info</a> and is available from <a href="https://github.com/HGNC/get-gene-info">our github repo</a>. The script utilises the HGNC REST service and allows the user to retrieve any data that is displayed within our gene symbol reports</p>
<p>This code will help many people that are wanting to use our REST API however if you think that this tool does not suit your needs, the code itself is a good starting point for developing your own as it queries the REST API in batches so that the REST service is not bombarded with requests.</p>
<p>A video on how to download and install the get-gene-info can be seen below</p>
<div class="youtube-container">
<iframe src="https://www.youtube-nocookie.com/embed/Zrn5l6fTVH0?cc_load_policy=1&rel=0&vq=hd1080" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

<h3>Command line requests</h3>
<p>Command line examples of downloading data from the REST service using <a href="http://curl.haxx.se">curl</a> and <a href="http://www.gnu.org/software/wget/">wget</a>.</p>
<pre style="background: rgba(238,238,238,0.92); color: #000;"><span style="color: #06f; font-style: italic;"># Retrieve REST service information as JSON using curl</span>
<span style="color: #06f; font-style: italic;"># -H = Add custom header </span>
curl -H<span style="color: #093;">"Accept:application/json"</span> <a href="http://rest.genenames.org/info" title="http://rest.genenames.org/info">http://rest.genenames.org/info</a>

<span style="color: #06f; font-style: italic;"># Fetch gene symbol record for HGNC ID 1097 as XML using wget</span>
<span style="color: #06f; font-style: italic;"># -q = quiet</span>
<span style="color: #06f; font-style: italic;"># -O- = Write to stdout</span>
<span style="color: #06f; font-style: italic;"># --header = Add custom header</span>
wget -qO- --header=<span style="color: #093;">'Accept:text/xml'</span> <a href="http://rest.genenames.org/fetch/hgnc_id/1097" title="http://rest.genenames.org/fetch/hgnc_id/1097">http://rest.genenames.org/fetch/hgnc_id/1097</a>

</pre>
<h3>Perl requests</h3>
<p>Using perl to ask how many genes contain the phrase "MAP kinase interacting" within the approved name and also have a locus type of "gene with protein product". The Perl code below utilises the modules JSON and HTTP::Tiny which you may need to download and install from CPAN.</p>
<pre style="background: rgba(238,238,238,0.92); color: #000;"><span style="color: #06f; font-style: italic;">#!/usr/local/bin/perl</span>
<span style="color: #00f;">use</span> strict;
<span style="color: #00f;">use</span> warnings;

<span style="color: #00f;">use</span> HTTP::Tiny;
<span style="color: #00f;">use</span> JSON;<br>use Encode;
<span style="color: #00f;">use</span> Data::Dumper;

<span style="font-weight: bold;">my</span> \$http = HTTP::Tiny<span style="color: #00f;">-&gt;</span>new();

<span style="font-weight: bold;">my</span> $server = <span style="color: #093;">'http://rest.genenames.org'</span>;
<span style="font-weight: bold;">my</span> $request_type= <span style="color: #093;">'/search'</span>;
<span style="font-weight: bold;">my</span> $query = <span style="color: #093;">'/name:%22MAP%20kinase%20interacting%22'</span> .
 <span style="color: #093;">'+AND+'</span> .
 <span style="color: #093;">'locus_type:%22gene%20with%20protein%20product%22'</span>;
<span style="font-weight: bold;">my</span> $response = $http<span style="color: #00f;">-&gt;</span>get($server.$request_type.$query, {
<span style="color: #6782d3;">headers </span>=&gt; { <span style="color: #093;">'Accept'</span><span style="color: #00f;"> =&gt;</span> <span style="color: #093;">'application/json'</span> }
});

<span style="color: #00f;">die</span> <span style="color: #093;">"Failed!<span style="color: #6782d3;">\n</span>"</span> <span style="color: #00f;">if</span> $response<span style="color: #00f;">-&gt;</span>{<span style="color: #6782d3;">status</span>} <span style="color: #33f; font-weight: bold;">ne</span> <span style="color: #093;">'200'</span>;
<span style="font-weight: bold;">my</span> $json_bytes = encode(<span style="color: #093;">'UTF-8'</span>, $response<span style="color: #00f;">-&gt;</span>{<span style="color: #6782d3;">content</span>});
<span style="font-weight: bold;">my</span> $result = decode_json($json_bytes);
<span style="font-weight: bold;">my</span> $statement = <span style="color: #093;">q{There are %d genes that contain the phrase }</span> .
<span style="color: #093;">q{"MAP kinase interacting" }</span> .
<span style="color: #093;">q{within the approved name which have the locus type}</span> .
<span style="color: #093;">q{"gene with protein product"}</span>;

<span style="color: #33f; font-weight: bold;">printf</span> $statement, $result<span style="color: #00f;">-&gt;</span>{<span style="color: #6782d3;">response</span>}<span style="color: #00f;">-&gt;</span>{<span style="color: #6782d3;">numFound</span>};

</pre>

<h3>Python requests</h3>
<p>This example uses python to display the approved gene symbol for a given HGNC ID using <strong>fetch</strong> to return a JSON object. In order to run the example below you may need to install the httplib2 library.</p>
<pre style="background: rgba(238,238,238,0.92); color: #000;"><span style="color: #06f; font-style: italic;">#!/usr/bin/python</span>

<span style="color: #00f;">import</span> httplib2 <span style="color: #00f;">as</span> http
<span style="color: #00f;">import</span> json

<span style="color: #00f;">try</span>:
<span style="color: #00f;">from</span> urlparse <span style="color: #00f;">import</span> urlparse
<span style="color: #00f;">except</span> <span style="color: #33f; font-weight: bold;">ImportError</span>:
<span style="color: #00f;">from</span> urllib.parse <span style="color: #00f;">import</span> urlparse

headers <span style="color: #00f;">=</span> {
<span style="color: #093;">'Accept'</span>: <span style="color: #093;">'application/json'</span>,
}

uri <span style="color: #00f;">=</span> <span style="color: #093;">'http://rest.genenames.org'</span>
path <span style="color: #00f;">=</span> <span style="color: #093;">'/fetch/hgnc_id/1097'</span>

target <span style="color: #00f;">=</span> urlparse(uri<span style="color: #00f;">+</span>path)
method <span style="color: #00f;">=</span> <span style="color: #093;">'GET'</span>
body <span style="color: #00f;">=</span> <span style="color: #093;">''</span>

h <span style="color: #00f;">=</span> http.Http()

response, content <span style="color: #00f;">=</span> h.request(
target.geturl(),
method,
body,
headers)

<span style="color: #00f;">if</span> response[<span style="color: #093;">'status'</span>] <span style="color: #00f;">==</span> <span style="color: #093;">'200'</span>:
<span style="color: #06f; font-style: italic;"># assume that content is a json reply</span>
<span style="color: #06f; font-style: italic;"># parse content with the json module </span>
data <span style="color: #00f;">=</span> json.loads(content)
<span style="color: #00f;">print</span> <span style="color: #093;">'Symbol:'</span> <span style="color: #00f;">+</span> data[<span style="color: #093;">'response'</span>][<span style="color: #093;">'docs'</span>][<span style="color: #06f;">0</span>][<span style="color: #093;">'symbol'</span>]

<span style="color: #00f;">else</span>:
<span style="color: #00f;">print</span> <span style="color: #093;">'Error detected: '</span> <span style="color: #00f;">+</span> response[<span style="color: #093;">'status'</span>]

</pre>

<h3>Ruby requests</h3>
<p>Fetch gene symbol report information as JSON for the gene which has BRAF as the approved symbol.</p>
<pre style="background: rgba(238,238,238,0.92); color: #000;"><span style="color: #06f; font-style: italic;">#!/usr/bin/ruby</span>

<span style="color: #00f;">require</span> <span style="color: #093;">'net/http'</span>
<span style="color: #00f;">require</span> <span style="color: #093;">'uri'</span>
<span style="color: #00f;">require</span> <span style="color: #093;">'rubygems'</span>
<span style="color: #00f;">require</span> <span style="color: #093;">'json'</span>
<span style="color: #00f;">require</span> <span style="color: #093;">'pp'</span>

server<span style="color: #00f;">=</span><span style="color: #093;">'http://rest.genenames.org'</span>
get_path <span style="color: #00f;">=</span> <span style="color: #093;">'/fetch/symbol/braf'</span>

url <span style="color: #00f;">=</span> <span style="color: #33f; font-weight: bold;">URI</span>.parse(server)
http <span style="color: #00f;">=</span> <span style="color: #33f; font-weight: bold;">Net</span>::<span style="color: #33f; font-weight: bold;">HTTP</span>.<span style="color: #00f;">new</span>(url.host, url.port)

request <span style="color: #00f;">=</span> <span style="color: #33f; font-weight: bold;">Net</span>::<span style="color: #33f; font-weight: bold;">HTTP</span>::<span style="color: #33f; font-weight: bold;">Get</span>.<span style="color: #00f;">new</span>(get_path, {<span style="color: #093;">'Accept'</span> =&gt; <span style="color: #093;">'application/json'</span>})
response <span style="color: #00f;">=</span> http.request(request)

<span style="color: #00f;">if</span> response.code <span style="color: #00f;">!=</span> <span style="color: #093;">"200"</span>
puts <span style="color: #093;">"Invalid response: #{response.code}"</span>
puts response.body
exit
<span style="color: #00f;">end</span>

result <span style="color: #00f;">=</span> <span style="color: #33f; font-weight: bold;">JSON</span>.parse(response.body)
pp result

</pre>
