---
layout: page
permalink: /talks/
title: talks
description: Invited talks, tutorials, and conference presentations from the ARIA Research Lab at NJIT.
keywords: ARIA Research Lab talks, Shivvrat Arya talks, neurosymbolic AI talks, NJIT AI seminar
nav: true
nav_order: 6
---

{% assign all_talks = site.data.talks %}
{% if all_talks and all_talks.size > 0 %}
{% assign talk_groups = all_talks | group_by: 'group_key' %}

  <div class="talk-cards-grid">
    {% for grp in talk_groups %}
      {% assign primary = grp.items.first %}
      {% assign thumb_src = primary.thumbnail | default: '' %}
      {% if thumb_src == '' and primary.youtube_id and primary.youtube_id != '' %}
        {% assign thumb_src = 'https://img.youtube.com/vi/' | append: primary.youtube_id | append: '/hqdefault.jpg' %}
      {% endif %}
      <div class="talk-card{% if primary.award and primary.award != '' %} talk-card--award{% endif %}">
        <div class="talk-card-body">
          <p class="talk-card-meta">
            <span class="talk-card-type">{{ primary.type_label | default: 'Talk' }}</span>
            {% if grp.items.size == 1 %}
              <span class="talk-card-sep">&mdash;</span>
              <span class="talk-card-date">{{ primary.date_display | default: primary.date }}</span>
            {% else %}
              <span class="talk-card-sep">&mdash;</span>
              <span class="talk-card-date">{{ grp.items.size }} deliveries</span>
            {% endif %}
            {% if primary.format and primary.format != '' %}
              <span class="talk-format-pill">{{ primary.format }}</span>
            {% endif %}
          </p>
          <h3 class="talk-card-title">{{ primary.title }}</h3>
          {% if grp.items.size == 1 %}
            <p class="talk-card-venue">
              {% if primary.venue_url and primary.venue_url != '' %}
                <a href="{{ primary.venue_url }}" target="_blank" rel="noopener noreferrer">{{ primary.venue }}</a>
              {% else %}
                {{ primary.venue }}
              {% endif %}
              {% if primary.location and primary.location != '' %} &middot; {{ primary.location }}{% endif %}
            </p>
          {% else %}
            <ul class="talk-deliveries-list">
              {% for item in grp.items %}
                <li>
                  <strong>{{ item.date_display | default: item.date }}</strong> &mdash;
                  {% if item.venue_url and item.venue_url != '' %}
                    <a href="{{ item.venue_url }}" target="_blank" rel="noopener noreferrer">{{ item.venue }}</a>
                  {% else %}
                    {{ item.venue }}
                  {% endif %}
                  {% if item.location and item.location != '' %} ({{ item.location }}){% endif %}
                </li>
              {% endfor %}
            </ul>
          {% endif %}
          {% if primary.award and primary.award != '' %}
            <p class="talk-card-award">
              <span class="award-badge"><i class="fa-solid fa-award award-icon" aria-hidden="true"></i> {{ primary.award }}</span>
            </p>
          {% endif %}
          {% assign has_talk_links = false %}
          {% if primary.slides and primary.slides != '' %}{% assign has_talk_links = true %}{% endif %}
          {% if primary.video and primary.video != '' %}{% assign has_talk_links = true %}{% endif %}
          {% if primary.paper and primary.paper != '' %}{% assign has_talk_links = true %}{% endif %}
          {% if primary.code and primary.code != '' %}{% assign has_talk_links = true %}{% endif %}
          {% if has_talk_links %}
            <div class="talk-card-links project-resource-links">
              {% if primary.slides and primary.slides != '' %}
                <a href="{{ primary.slides }}" target="_blank" rel="noopener noreferrer" class="project-resource-btn">
                  <i class="fa-solid fa-chalkboard" aria-hidden="true"></i> Slides
                </a>
              {% endif %}
              {% if primary.video and primary.video != '' %}
                <a href="{{ primary.video }}" target="_blank" rel="noopener noreferrer" class="project-resource-btn">
                  <i class="fa-solid fa-video" aria-hidden="true"></i> Video
                </a>
              {% endif %}
              {% if primary.paper and primary.paper != '' %}
                <a href="{{ primary.paper }}" target="_blank" rel="noopener noreferrer" class="project-resource-btn">
                  <i class="fa-solid fa-file-lines" aria-hidden="true"></i> Paper
                </a>
              {% endif %}
              {% if primary.code and primary.code != '' %}
                <a href="{{ primary.code }}" target="_blank" rel="noopener noreferrer" class="project-resource-btn">
                  <i class="fa-brands fa-github" aria-hidden="true"></i> Code
                </a>
              {% endif %}
            </div>
          {% endif %}
          {% if primary.abstract and primary.abstract != '' %}
            <details class="talk-abstract-details">
              <summary>Abstract</summary>
              <p class="talk-abstract-text">{{ primary.abstract }}</p>
            </details>
          {% endif %}
        </div>
        {% if thumb_src != '' %}
          <img src="{{ thumb_src }}" alt="{{ primary.title | escape }}" class="talk-card-thumb" loading="lazy">
        {% endif %}
      </div>
    {% endfor %}
  </div>
{% else %}
  <p><em>Talks will appear here soon.</em></p>
{% endif %}

{% comment %}
R03 (2027-01-01): papers whose publications.bib entry has a `video` field (a recorded conference talk), drawn with the
publications template (the bib layout) so the entry, venue, and links match /publications/. Hidden when none has one.
{% endcomment %}
{% capture paper_talks %}{% bibliography --query @*[video] --group_by none %}{% endcapture %}
{% if paper_talks contains "<li" %}

  <h2 class="paper-talks-heading">Recorded paper talks</h2>
  <p>Conference talks recorded for our papers. The Video button opens the recording.</p>
  <div class="publications paper-talks" markdown="0">
    {{ paper_talks }}
  </div>
{% endif %}
