---
layout: project
redirect: /projects/#l2b
sitemap: false
project_id: l2b
title: "L2B"
subtitle: "Learning to Bound: Monotonic, Calibrated Neural Upper Bounds for MPE Inference"
description: Neural network that predicts upper bounds for branch-and-bound MPE search in milliseconds. Bounds are monotone in the evidence by construction, and calibration makes them valid with high probability.
img: assets/img/publication_preview/L2B.png
img_alt: L2B pipeline with a network that maps an encoded partial assignment to a bound, calibration by number of assigned variables, and use on a new query
importance: 13
research_areas: [Neuro-Symbolic Reasoning and Probabilistic Inference]
artifact_types: [algorithm]
tasks: [inference-bounds, mpe]
publications: [vyas2026learning]
search_terms: [Learning to Bound, branch and bound, AOBB, conformal calibration, monotonic neural network, mini-bucket elimination, graphical models]
relations:
  - { kind: related, id: neural-dual-bounds, note: bounds that are valid by construction rather than by calibration }
---
