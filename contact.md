---
layout: page
title: Contact
subtitle: We'd love to hear from you
permalink: /contact/
wide: true
---
{% comment %}
  The sign-up form is a Google Form. Its link is set in _config.yml ("contact_form_url").
{% endcomment %}
{% assign form = site.contact_form_url %}
<div class="contact-layout">
  <section class="form-panel">
    <h2>Stay up to date about the latest news &amp; events</h2>
    {% if form != "" %}
      {% if form contains "embedded=true" %}{% assign src = form %}{% elsif form contains "?" %}{% assign src = form | append: "&embedded=true" %}{% else %}{% assign src = form | append: "?embedded=true" %}{% endif %}
      <iframe class="google-form" src="{{ src }}" height="{{ site.contact_form_height | default: 1150 }}" title="Sign up for Roots of Change Community Centre news and events" loading="lazy">Loading…</iframe>
      <p class="small muted">Form not showing? <a href="{{ form }}">Open it in a new page</a>.</p>
    {% else %}
      <p>Send us your name and city, and we'll keep you updated on Roots of Change Community Centre projects and events.</p>
      <p><a class="btn" href="mailto:{{ site.email }}?subject=Please%20add%20me%20to%20the%20ROCCC%20mailing%20list">Subscribe by email</a></p>
    {% endif %}
    <p class="small muted">This information will be used solely to contact you regarding Roots of Change Community Centre projects, classes, or updates. Your information will not be shared elsewhere and will be kept safe to the best of our abilities.</p>
  </section>

  <aside class="contact-side">
    <h2>Contact us</h2>
    <ul class="plain">
      {% for e in site.emails %}
        <li><span class="muted">{{ e.label }}</span><br><a href="mailto:{{ e.address }}">{{ e.address }}</a></li>
      {% endfor %}
    </ul>
    <h2>Follow us</h2>
    <p class="social-buttons">
      {% if site.social.facebook %}<a class="btn btn-outline btn-small" href="{{ site.social.facebook }}">Facebook</a>{% endif %}
      {% if site.social.instagram %}<a class="btn btn-outline btn-small" href="{{ site.social.instagram }}">Instagram</a>{% endif %}
      {% if site.social.x %}<a class="btn btn-outline btn-small" href="{{ site.social.x }}">X (Twitter)</a>{% endif %}
    </p>
  </aside>
</div>
