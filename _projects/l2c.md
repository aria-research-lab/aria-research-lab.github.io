---
layout: project
project_id: l2c
title: "L2C"
subtitle: "Learning to Condition: A Neural Heuristic for Scalable MPE Inference"
seo: { title: "Learning to Condition (L2C)" }
description: Neural heuristic that scores variable-value assignments by their utility for conditioning, before exact MPE inference or within branch-and-bound search.
img: assets/img/publication_preview/L2C.png
img_alt: L2C network with variable and evidence embeddings, multi-head attention, residual blocks, and separate optimality and simplification heads
importance: 5
research_areas: [Neuro-Symbolic Reasoning and Probabilistic Inference]
artifact_types: [algorithm]
tasks: [mpe]
publications: [malhotra2025learning]
frameworks: [PyTorch, PySCIPOpt]
search_terms: [Python, Learning to Condition, branch and bound, SCIP, DAOOPT, conditioning, beam search, neural heuristic, UAI]
license: MIT
requirements: Python 3.8, PyTorch 2.4, PySCIPOpt 5.2 (versions used by the authors)
links:
  - { kind: code, url: "https://github.com/brijml/L2C" }
  - { kind: demo, url: "/research/#l2c-details-wrapper", label: Conditioning walkthrough }
  - { kind: reproduce, url: "https://github.com/brijml/L2C#5-data-collection", label: "Data, training, and evaluation" }
---

Learning to Condition (L2C) is a scalable, data-driven framework for accelerating **Most Probable Explanation (MPE)** inference in Probabilistic Graphical Models (PGMs).

MPE inference—finding the most likely assignment to unobserved variables given evidence—is fundamentally NP-hard and computationally intractable in high-treewidth models. L2C trains a neural network to score variable-value assignments based on their utility for conditioning, given observed evidence, substantially reducing search spaces while maintaining or improving solution quality.

## Problem Setting & Motivation

- **Task (MPE Inference)**: Given a probabilistic graphical model, evidence $$e$$, and query variables $$Q$$, find the assignment $$q^*$$ to the query variables that is most probable given the evidence: $$q^* = \arg\max_{q} P(q \mid e)$$
- **Challenge**: In high-treewidth models, exact inference is intractable.
- **Conditioning Approach**: Assigning values to a subset of variables simplifies the remaining problem by reducing it to the remaining variables. However, selecting which variables to condition on and which values to assign is a critical combinatorial challenge.

## Key Ideas

- **Neural Conditioning Heuristic**: L2C trains a deep neural network that evaluates candidate variable-value assignments based on how effectively they reduce downstream search complexity without sacrificing solution quality.
- **Scalable Data Generation**: Extracts training signals from the search traces of existing MPE solvers. An oracle solves each training query once, then re-solves it with sampled variables fixed. The solutions and solver statistics provide the labels.
- **Flexible Search Integration**:
  - _Pre-conditioning_: Applies the learned heuristic to condition high-impact variables prior to invoking exact inference solvers.
  - _Branch-and-Bound Guidance_: Serves as a branching and node selection policy within branch-and-bound solvers.
- **Empirical Scalability**: On MPE queries over high-treewidth models, the paper reports that the learned heuristic significantly reduces the search space while maintaining or improving solution quality.

## Quick Start

```bash
git clone https://github.com/brijml/L2C.git
cd L2C
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

Download a benchmark model in UAI format and save it as `MPE/dataset/<NETWORK_NAME>/pgm-model.uai`. The repository README then gives the commands for sampling, dataset creation, training, and evaluation.
