---
layout: page
title: Software & Research Artifacts
nav_title: projects
permalink: /projects/
description: Software, datasets, benchmarks, and reusable research artifacts from the ARIA Research Lab at NJIT, including Neural Dual Bounds, NeuPI, CaptainCook4D, Learning to Condition, CoLa-VAE, and neural optimization.
keywords: ARIA Lab software, ARIA Lab research artifacts, ARIA Lab projects, NJIT AI software, open-source datasets, AI benchmarks, Shivvrat Arya, Neural Dual Bounds, NeuPI, CaptainCook4D, Learning to Condition, CoLa-VAE, neural combinatorial optimization, structured AI
nav: true
nav_order: 4
display_categories: [datasets, libraries, research]
horizontal: false
---

<div class="page-description" style="margin-bottom: 2em;">
  <p>
    Explore our software libraries, algorithm implementations, datasets, benchmarks, and other research artifacts that enable reproducible research and advance the development of intelligent systems.
  </p>
</div>

<!-- pages/projects.md -->
<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  <a id="{{ category }}" href=".#{{ category }}">
    <h2 class="category">{{ category }}</h2>
  </a>
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>
