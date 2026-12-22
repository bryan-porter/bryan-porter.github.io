---
layout: page
title: How to AI
permalink: /how-to-ai/
---

Practical guides and prompts for using AI in everyday work.

{% assign guides = site.posts | where: "category", "how-to-ai" %}
{% for guide in guides %}
## [{{ guide.title }}]({{ guide.url | relative_url }})

{{ guide.description }}

{% endfor %}
