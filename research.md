---
layout: page
title: Research
subtitle: Where off-flavours come from, how people perceive them, and how to design them out.
permalink: /research/
prose: false
---

{% for r in site.data.research %}
<section class="research-theme" id="{{ r.title | slugify }}">
  <span class="num">{{ forloop.index | prepend: '0' | slice: -2, 2 }}</span>
  <div class="prose">
    <h2>{{ r.title }}</h2>
    <p>{{ r.summary }}</p>
    {% if r.keywords %}<div class="keywords">{% for k in r.keywords %}<span class="tag">{{ k }}</span>{% endfor %}</div>{% endif %}
    {% if r.image and r.image != "" %}<img src="{{ r.image | relative_url }}" alt="{{ r.image_alt }}">{% endif %}
  </div>
</section>
{% endfor %}

<div class="prose" markdown="1">

## Facilities

- **Flavour chemistry:** GC-MS with olfactometry port (GC-O), headspace SPME, electronic nose
- **Sensory science:** 12 sensory booths with controlled lighting, a trained descriptive panel and a consumer-testing kitchen
- **Biology & bioprocessing:** photobioreactors for microalgae, a pilot-scale fermenter, and a greenhouse bay for pulse lines

## Funding

We are grateful for support from *Funding Agency A*, *Funding Agency B* and our industry partners.

</div>
