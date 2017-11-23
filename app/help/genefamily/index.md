---
layout:     default
title:      Genefamily help
date:       2016-07-21
mod_date:   Thurday, July 21, 2016
author:     Kristian Gray
editor:     Kristian Gray
published:  true
---
<h2>Introduction</h2>
<p>We strongly encourage naming families and groups of genes related by sequence and/or function using a "root" symbol. This is an efficient and informative way to name related genes, and already works well for a number of established gene families. Our gene family data are now fully searchable via our search tool, please see <a href="/help/search">search help</a> for further information.</p>

<h2>Gene family index</h2>
<p>Our <a href="/data/genefamily/">gene family index</a> is ordered alphabetically according to family name, with root symbols shown in a separate column. Results are paginated and the user can choose to alter the number of results per page. Typing in either search box narrows down the results based on the input, as shown in the example below.</p>
<figure>
  <img src="/img/gene-family-index-952x605.png" alt="Gene family index" class="img-responsive center-block">
  <figcaption class="text-center">Figure 1: The gene family index.</figcaption>
</figure>

<h2>Gene family pages</h2>
<p>Our gene family pages have been redesigned to provide more information, conform to a more standardised format, and make it easier to browse between families. An example gene family page for <a href="/data/genefamily/#!/set/180">Cholinergic receptors, muscarinic</a> is shown below.</p>
<figure>
  <img src="/img/gene-family-report.png" alt="Example gene family report" class="img-responsive center-block">
  <figcaption class="text-center">Figure 2: The new Gene Family page for "Cholinergic receptors, muscarinic"</figcaption>
</figure>
<h3>Gene family names, IDs and aliases</h3>
<p>Each gene family has a unique numerical ID that forms the last part of the gene family page URL to aid linking and downloading. For example the numerical ID for "<strong>Cholinergic receptors, muscarinic</strong>" is <strong>180</strong>. Each family also has a unique gene family name and, where a family has a root symbol, this is shown in parentheses next to the name. Please note that not all gene family pages equate to a particular set of genes with the same root symbol; in these cases only a gene family name is displayed. Other commonly-used gene family names and abbreviations are listed following the text “Also known as:” e.g. "<strong>Cholinergic receptors, muscarinic</strong>" are also known as "<strong>Muscarinic acetylcholine receptors</strong>", "<strong>Muscarinic receptors</strong>" and "<strong>mAChRs</strong>".</p>

<h3>Gene family hierarchy map</h3>
<div id="hag">
<p>The gene family pages provide a display of curated hierarchical relationships between families and allow users to browse easily through each hierarchy. All gene families that fall into hierarchies include a "Gene family hierarchy map". By default each gene family rectangle contains a link to that particular gene family page and therefore clicking anywhere on the rectangle will open that particular family. In the top right hand corner the user may click on the switch to activate the rearrange mode which changes the behaviour of the rectangles. The rectangles in this mode are no longer links however clicking and holding the mouse button highlights the current gene family and its direct relatives, and highlights the path. Users can move each gene family within the page by clicking and dragging the box which allows the user to reorganise the diagram within rearrange mode. To return to the default mode and to activate the links just click on the switch once more</p>
</div>
<p>In addition to the map, text links to any related families are provided within the page. For example, in Fig 2 there are direct links to the <a href="/data/genefamily/#!/set/168">Amine receptors</a> and <a href="/data/genefamily/#!/set/175">Cholinergic receptors</a>.</p>


<h3>Gene family descriptions</h3>
<p>Many of our gene family pages contain a description of the family. These are often from Wikipedia (as shown in Fig 2) or UniProt (e.g. <a href="/data/genefamily/#!/set/597">Integrins</a>), in which case the source is clearly marked with a link through to the original page. In some cases the descriptions have been written by HGNC curators and these can be identified by [Source: HGNC] (e.g. <a href="/data/genefamily/#!/set/350">IGH orphons</a>); if they come from another source this will be clearly displayed within square brackets.</p>

<h3>Example gene mapped domains graphic</h3>
<p>Where gene family members share a particular protein domain we often show a graphical display of the protein domain structure for an example gene family member, which is sourced from <a href="http://pfam.xfam.org/">Pfam</a> via <a href="http://www.uniprot.org/">UniProt</a> ID.&nbsp; In Fig. 2 the domain structure is shown for the product of the <a href="/data/gene-symbol-report/#!/hgnc_id/HGNC:1950">CHRM1</a> gene. Hovering over a domain within the graphic will reveal a label containing the domain name, description and Pfam family ID, while clicking on a domain takes the user through to the Pfam description page for that domain.</p>

<h3>Genes within the family</h3>
<p>HGNC Symbol Reports for each gene within a family can be accessed by clicking on the Approved Symbol. By default the table of family members is sorted by Approved Symbol, but where the family shares a root symbol the members can be sorted by that symbol even where it is a synonym or previous symbol, e.g. in the <a href="/data/genefamily/#!/set/499">DEAD box polypeptides (DDX)</a> family INTS6 is sorted by its previous symbol of DDX26. Note that the symbol used for sorting is highlighted in green to make this clear.</p>

<p>Above the table of family members there is a small pie chart symbol next to the text “Genes contained within the family”. Clicking on the pie chart opens a pop-up box containing statistics on the locus types of the genes included in the family. For example, the <a href="/data/genefamily/#!/set/778">Tubulin</a> gene family contains 22 protein-coding genes and four pseudogenes.</p>

<h3>Gene family downloads</h3>
<p>We now provide a way of downloading gene families as data sets, allowing users to choose between downloading a single family or the entire family hierarchy. For example, users can choose between downloading only the <a href="/data/genefamily/#!/set/180">Cholinergic receptors, muscarinic</a> genes shown in Fig 2 or they can browse through to the <a href="/data/genefamily/#!/set/139">G protein-coupled receptors</a> and download all genes belonging to that hierarchy. Each gene family page has a download link at the bottom of the page that generates a text file with all gene symbols and extra data fields such as "Approved Name" and "HGNC ID". Please note that some gene family pages do not contain a list of genes because these are included to complete the hierarchical structure; these pages enable users to download all the genes from further down the hierarchy, e.g. <a href="/data/genefamily/#!/set/168">Amine receptors</a> and <a href="/data/genefamily/#!/set/175">Cholinergic receptors</a>.</p>


<h3>Summary of core data fields</h3>
<div id="core-fields">
<dl class="group-spaced">
  <dt><a name="family_name_root" id="family_name_root"></a>Gene family name and root symbol</dt>
  <dd>At the top of the gene family report page we display the family name and if applicable the common root symbol of the genes associated with the gene family within rounded brackets.</dd>

  <dt><a name="also_known_as" id="also_known_as"></a>Also known as</dt>
  <dd>Synonymous names for the gene family.</dd>

  <dt><a name="subset_of" id="subset_of"></a>A subset of</dt>
  <dd>This field contains links to families that the current set belongs.</dd>

  <dt><a name="has_subsets" id="has_subsets"></a>Family contains the following subsets</dt>
  <dd>Contains links to sub sets within the current family.</dd>

  <dt><a name="comments" id="comments"></a>Comments</dt>
  <dd>This field contains useful information about the gene family supplied by one of our curators.</dd>

  <dt><a name="specialists" id="specialists"></a>Specialist advisors</dt>
  <dd>Names of specialists that advise and recommend appropriate gene symbols to the committee for a particular gene family.</dd>

  <dt><a name="ext_res" id="ext_res"></a>External resources</dt>
  <dd>Links to resources that will provide extra information about the current family.</dd>

  <dt><a name="publications" id="publications"></a>Publications</dt>
  <dd>References pertinent to the gene family. The user can choose to view these references at either <a href="https://www.ncbi.nlm.nih.gov/pubmed/">PubMed</a> or <a href="http://europepmc.org">European PubMed Central</a>. This section does not aim to list all possible published papers on the set but provides links to papers that first described the gene family in question or papers that are particularly relevant to the nomenclature of the genes.</dd>

  <dt><a name="downloads" id="downloads"></a>Downloads</dt>
  <dd>Download gene family data in a csv text format.</dd>
</dl>
</div>









