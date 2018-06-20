---
layout:     default
no_toc:     true
title:      Gene names in the News
date:       2016-07-04
mod_date:   Monday, July 4, 2016
author:     Kristian Gray
editor:     Kristian Gray
published:  true
---

{% for post in site.categories['media']  limit:1 %}
## {{ post.title }}
  {{ post.date | date: "%b %-d, %Y" }}
  
  {{ post.content }}
{% endfor %}

## Previous news announcements
{% for post in site.categories['media'] offset:1 %}
### {{ post.title }} ({{ post.date | date: "%b %-d, %Y" }})
  {{ post.excerpt | strip_html | truncatewords:25 }}

  [More...]({{ post.url }})
{% endfor %}