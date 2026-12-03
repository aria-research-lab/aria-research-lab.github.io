---
layout: research_direction
direction: ai-for-scientific-discovery
permalink: /research/ai-for-scientific-discovery/
title: AI for Scientific Discovery
description: How the ARIA Research Lab builds scientific structure and prior knowledge into machine learning models, currently for single-cell genomics and transcriptomics.
keywords: AI for science, computational biology, single-cell RNA sequencing, cell-cell communication, variational autoencoder, CoLa-VAE, ARIA Research Lab, NJIT
---

{% include projects/pub_index.liquid %}

We develop machine learning methods that incorporate scientific structure, prior knowledge, and domain constraints into data-driven models for scientific discovery. By combining representation learning, generative modeling, graph-based reasoning, and optimization with domain knowledge, we aim to build models that support both accurate prediction and scientifically meaningful interpretation.

{% include research/lead.liquid %}

## Computational Biology

_Can knowledge of how cells communicate help recover what noisy measurements miss?_

**Challenge.** Single-cell RNA sequencing is sparse, and dropout noise hides meaningful expression. A missing ligand or receptor measurement can cause false negatives in downstream analyses.

**Approach.** We incorporate biological knowledge, including molecular interactions and cell-cell communication structure, directly into deep generative models. The aim is to learn representations that reflect cellular organization, heterogeneity, and intercellular relationships.

**Reported so far.** A preprint, not yet a peer-reviewed publication, reports improved detection of cell-cell communication programs, less batch-associated variation, and better spatial transcriptomic deconvolution after denoising when spatially constrained communication structure was incorporated.

{% include research/papers.liquid keys="Chen2026.03.28.715052.CCC" %}
