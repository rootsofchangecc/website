---
layout: page
title: Contact
subtitle: Stay up to date about the latest news and events
permalink: /contact/
---

<div class="contact-grid">
  <div>
    <h2>Email us</h2>
    <ul class="plain">
      {% for e in site.emails %}
        <li><span class="muted">{{ e.label }}</span><br><a href="mailto:{{ e.address }}">{{ e.address }}</a></li>
      {% endfor %}
    </ul>
  </div>
  <div>
    <h2>Join our mailing list</h2>
    <p>Send us your name and city, and we'll keep you updated on Roots of Change Community Centre projects and events.</p>
    <p><a class="btn" href="mailto:{{ site.email }}?subject=Please%20add%20me%20to%20the%20ROCCC%20mailing%20list">Subscribe by email</a></p>
    <p class="small muted">Your information will be used solely to contact you about Roots of Change Community Centre projects or updates. It will not be shared elsewhere.</p>
  </div>
</div>

## Follow us

<p class="social-buttons">
  {% if site.social.facebook %}<a class="btn btn-outline" href="{{ site.social.facebook }}">Facebook</a>{% endif %}
  {% if site.social.instagram %}<a class="btn btn-outline" href="{{ site.social.instagram }}">Instagram</a>{% endif %}
  {% if site.social.x %}<a class="btn btn-outline" href="{{ site.social.x }}">X (Twitter)</a>{% endif %}
</p>
