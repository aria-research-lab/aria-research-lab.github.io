---
layout: page
permalink: /people/
title: people
description: Members of the ARIA Research Lab at NJIT, directed by Dr. Shivvrat Arya.
keywords: ARIA Lab people, ARIA Research Lab members, Shivvrat Arya, NJIT Computer Science lab
nav: true
nav_order: 7
---

<div class="people-top-grid">
  <div class="people-pi-col">
    <h2>Principal Investigator</h2>
    <div class="pi-card">
      <img src="{{ '/assets/img/prof_pic.jpg' | relative_url }}" alt="Dr. Shivvrat Arya" class="pi-card-photo">
      <div class="pi-card-info">
        <h3><a href="https://shivvrat.github.io/" target="_blank" rel="noopener noreferrer">Dr. Shivvrat Arya</a></h3>
        <p class="pi-card-role">Assistant Professor of Computer Science</p>
        <p class="pi-card-affil">Ying Wu College of Computing &middot; NJIT</p>
        <p class="pi-card-office">GITC 4304 &middot; Newark, NJ</p>
        <div class="pi-card-links">
          <a href="https://shivvrat.github.io/" target="_blank" rel="noopener noreferrer" title="Personal Website" aria-label="Personal Website"><i class="fa-solid fa-house" aria-hidden="true"></i></a>
          <a href="https://scholar.google.com/citations?user=eM1co-kAAAAJ&hl=en" target="_blank" rel="noopener noreferrer" title="Google Scholar" aria-label="Google Scholar"><i class="ai ai-google-scholar" aria-hidden="true"></i></a>
          <a href="https://github.com/Shivvrat" target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub"><i class="fa-brands fa-github" aria-hidden="true"></i></a>
          <a href="mailto:shivvrat.arya@njit.edu" title="Email" aria-label="Email"><i class="fa-solid fa-envelope" aria-hidden="true"></i></a>
        </div>
      </div>
    </div>
  </div>

  <div class="people-join-col">
    <h2>Joining the Lab</h2>
    <blockquote class="block-tip" markdown="1">

📢 **We're hiring!** We are recruiting motivated Ph.D. students ({{ site.data.recruiting.start_terms_and }}), as well as M.S. and undergraduate researchers at NJIT.

- **Ph.D. Applicants:** Review our [Ph.D. openings](/hiring/) and submit the [interest form]({{ site.data.recruiting.application_form_url }}).
- **NJIT M.S. &amp; Undergrad Students:** Explore [undergraduate &amp; M.S. research pathways](/hiring/undergraduate-ms-research) ({{ site.data.recruiting.research_credit_undergrad_courses | join: "/" }}, {{ site.data.recruiting.research_credit_ms_courses | join: "/" }}).
- **Visitors &amp; Collaborators:** Reach out if your interests align with our [research directions](/research/).

</blockquote>
  </div>
</div>

{% assign members = site.data.lab_members %}
{% if members %}
{% if members.phd_students and members.phd_students.size > 0 %}

<h2 class="people-section-heading">Ph.D. Students</h2>
<div class="member-cards-grid">
{% for m in members.phd_students %}
<div class="member-card">
{% if m.photo and m.photo != '' %}
<img src="{{ '/assets/img/' | append: m.photo | relative_url }}" alt="{{ m.name | escape }}" class="member-avatar-img">
{% else %}
<div class="member-avatar-initials" aria-hidden="true">{{ m.initials }}</div>
{% endif %}
<div class="member-card-body">
<h3>{% if m.url and m.url != '' %}<a href="{{ m.url }}" target="_blank" rel="noopener noreferrer">{{ m.name }}</a>{% else %}{{ m.name }}{% endif %}</h3>
<p class="member-role">{{ m.role }}</p>
{% if m.research and m.research != '' %}<p class="member-research">{{ m.research }}</p>{% endif %}
</div>
</div>
{% endfor %}
</div>
{% endif %}

{% if members.ms_students and members.ms_students.size > 0 %}

<h2 class="people-section-heading">M.S. Researchers</h2>
<div class="member-cards-grid">
{% for m in members.ms_students %}
<div class="member-card">
{% if m.photo and m.photo != '' %}
<img src="{{ '/assets/img/' | append: m.photo | relative_url }}" alt="{{ m.name | escape }}" class="member-avatar-img">
{% else %}
<div class="member-avatar-initials" aria-hidden="true">{{ m.initials }}</div>
{% endif %}
<div class="member-card-body">
<h3>{% if m.url and m.url != '' %}<a href="{{ m.url }}" target="_blank" rel="noopener noreferrer">{{ m.name }}</a>{% else %}{{ m.name }}{% endif %}</h3>
<p class="member-role">{{ m.role }}</p>
{% if m.research and m.research != '' %}<p class="member-research">{{ m.research }}</p>{% endif %}
</div>
</div>
{% endfor %}
</div>
{% endif %}

{% if members.undergrad_students and members.undergrad_students.size > 0 %}

<h2 class="people-section-heading">Undergraduate Researchers</h2>
<div class="member-cards-grid">
{% for m in members.undergrad_students %}
<div class="member-card">
{% if m.photo and m.photo != '' %}
<img src="{{ '/assets/img/' | append: m.photo | relative_url }}" alt="{{ m.name | escape }}" class="member-avatar-img">
{% else %}
<div class="member-avatar-initials" aria-hidden="true">{{ m.initials }}</div>
{% endif %}
<div class="member-card-body">
<h3>{% if m.url and m.url != '' %}<a href="{{ m.url }}" target="_blank" rel="noopener noreferrer">{{ m.name }}</a>{% else %}{{ m.name }}{% endif %}</h3>
<p class="member-role">{{ m.role }}</p>
{% if m.research and m.research != '' %}<p class="member-research">{{ m.research }}</p>{% endif %}
</div>
</div>
{% endfor %}
</div>
{% endif %}

{% if members.collaborators and members.collaborators.size > 0 %}

<h2 class="people-section-heading">Collaborators</h2>
<p>Co-authors of the lab's papers since it was established at NJIT. Institutions are as listed on the papers.</p>
<ul class="alumni-grid">
{% for person in members.collaborators %}
<li class="alumni-item">
<p class="alumni-name">{{ person.name }}</p>
<p class="alumni-meta">{{ person.institution }}</p>
{% if person.outputs.size > 0 %}<p class="alumni-meta">{{ person.outputs | join: ", " }}</p>{% endif %}
</li>
{% endfor %}
</ul>
{% endif %}

{% if members.alumni and members.alumni.size > 0 %}

<h2 class="people-section-heading">Alumni</h2>
<ul class="alumni-grid">
{% for alum in members.alumni %}
<li class="alumni-item">
<p class="alumni-name">{{ alum.name }}</p>
<p class="alumni-meta">
{{ alum.role }}{% if alum.institution %}, {{ alum.institution }}{% endif %} &middot; until {{ alum.end_year }}
</p>
{% if alum.first_position and alum.first_position != '' %}<p class="alumni-meta">First position: {{ alum.first_position }}</p>{% endif %}
</li>
{% endfor %}
</ul>
{% endif %}
{% endif %}
