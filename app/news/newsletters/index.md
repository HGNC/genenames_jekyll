---
layout:     default-no-toc
title:      Newsletter archive
date:       2016-07-04
mod_date:   Tuesdat, July 5, 2016
author:     Kristian Gray
editor:     Kristian Gray
published:  true
---

<div class="table-responsive">
  <table class="table table-bordered table-striped">
    <thead>
      <th>Issue</th>
      <th>Month</th>
      <th>Year</th>
    </thead>
    <tbody>
    
{% for post in site.categories['newsletters'] %}
      <tr>
        <td>
          <a href="{{ post.url }}">{{ post.title }}</a>
        </td>
        <td>
          {{ post.date | date: "%B" }}
        </td>
        <td>
          {{ post.date | date: "%Y" }}
        </td>
      </tr>
{% endfor %}
      
    </tbody>
  </table>
</div>