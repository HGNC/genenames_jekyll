---
layout:     default
title:      Search help
date:       2016-07-20
mod_date:   Wednesday, July 20, 2016
author:     Kristian Gray
editor:     Kristian Gray
published:  true
---

<p>Our search options allow users to search all of our active gene symbol reports, gene family reports and static web pages quickly and with ease. The search server utilises Apache Solr which offers a powerful full-text search, hit highlighting and faceted searching. Faceted searching allows you to search for a particular keyword and then filter the results by record/page type, locus group and locus type.</p>

<p>The search form can be found within the mast head of each page. Enter a search term within the search input box and click on the spy glass icon; the default option searches the whole site including gene symbol reports and gene families. Users can also click on the drop down to the left of the input box and search only specific areas of the site (i.e symbols, gene families or static web pages).</p>

<h2>Basic search</h2>
<p>The simplest way to search is to type a query word/ID into the input box within the mast head and click on the spy glass while the dropdown specifies "Search everything". The default option is a full-text search over all the indexes and fields. If reports are found containing the keyword/ID they are displayed in order of relevance (for more information see indexed fields for each search type). On the left hand side of the results page the filter options (where available) are shown with the numbers of reports associated with each facet. If the results include gene symbols then clicking on the facet "Gene" will filter the results by this type and will change the faceting to display the locus groups and types that are relevant to the search results; enabling further filtering by locus type. Users can also change the default number of results per page from 10 up to 200.</p>

<p>The results display specific fields from within the search index which differ depending on the document type. The first line of each result contains the <strong>gene symbol</strong> and the <strong>gene name</strong> if the result is a gene symbol report, the <strong>family name</strong> if it's a gene family report or the <strong>page title</strong> if it hits any other page within the site. The second row will show the type of the indexed document (i.e gene, family or site) if searching everything, and will also contain some of the important fields to help identify the hit. The third row reports the field the keyword/ID matches, so if the keyword matched an approved symbol within a gene symbol report the third row would say "<strong>Matches: Gene symbol etc</strong>" as seen below in figure 1.</p>

<p><strong>Figure 1: Example of a basic "Search everything" search showing the facets, paging and summarised information.</strong></p>