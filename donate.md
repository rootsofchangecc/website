---
layout: page
title: Donate
subtitle: Help us build a place of Worship, Education, and Recreation in North York
permalink: /donate/
---
{% comment %}
  The PayPal link, e-Transfer details and cheque name are set in _config.yml (under "donate:").
{% endcomment %}

{% include fundraising.html %}

<div class="donate-options">
  <div class="option">
    <h2>PayPal</h2>
    <p>Donate securely online by credit card or PayPal account.</p>
    {% if site.donate.paypal_url != "" %}
      <p><a class="btn btn-gold" href="{{ site.donate.paypal_url }}">Donate with PayPal</a></p>
    {% else %}
      <p><em>PayPal link coming soon.</em></p>
    {% endif %}
  </div>
  <div class="option">
    <h2>Interac e-Transfer</h2>
    <p>Send to <a href="mailto:{{ site.donate.etransfer_email }}">{{ site.donate.etransfer_email }}</a><br>
    Password: <strong>{{ site.donate.etransfer_password }}</strong></p>
  </div>
  <div class="option">
    <h2>Cheque</h2>
    <p>Payable to <strong>{{ site.donate.cheque_payable_to }}</strong></p>
  </div>
</div>

<p class="center muted">جزاكم الله خيرا — thank you for your support.</p>
