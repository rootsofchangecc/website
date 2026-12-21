---
layout: page
title: Past Events
section: Events
subtitle: Fundraisers, community support, courses and workshops
permalink: /past-events/
wide: true
---
{% comment %}
  Each card below comes from a file in the _events folder.
  Events with a "year" are listed newest first; events without a year come after.
{% endcomment %}
{% assign events = site.events | sort: "year" | reverse %}
<div class="card-grid">
  {% for event in events %}
    {% include event-card.html event=event %}
  {% endfor %}
</div>
