---
layout:     default
title:      New features and changes
date:       2015-06-09
mod_date:   Thursday, May 5, 2016
author:     Kristian Gray
editor:     Kristian Gray
published:  true
---

{% for post in site.categories['changes']  limit:1 %}
## {{ post.title }}
  {{ post.date | date: "%b %-d, %Y" }}
  
  {{ post.content }}
{% endfor %}

## Previous introduced features and changes
{% for post in site.categories['changes'] offset:1 %}
### {{ post.title }} ({{ post.date | date: "%b %-d, %Y" }})
  {{ post.excerpt | strip_html | truncatewords:50 }}

  [More...]({{ post.url }})
{% endfor %}