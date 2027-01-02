---
layout: research_direction
direction: neurosymbolic-inference
permalink: /research/neurosymbolic-inference/
title: Neuro-Symbolic Reasoning and Probabilistic Inference
description: How the ARIA Research Lab combines neural networks with probabilistic inference, classical solvers, and mathematical optimization, with papers, milestones, and interactives.
keywords: neurosymbolic AI, probabilistic inference, most probable explanation, MPE, MAP inference, marginal MAP, probabilistic graphical models, probabilistic circuits, branch and bound, ARIA Research Lab, NJIT
---

{% include projects/pub_index.liquid %}

We develop learning-based and optimization-based methods for reasoning under uncertainty in structured probabilistic models. Rather than committing to a single computational paradigm, we study how learned and algorithmic components can be combined at different levels of the inference pipeline, and how probabilistic models over learned features improve tasks such as multi-label image and video classification.

{% include research/lead.liquid %}

## Neural Approximation of Probabilistic Inference

_Can neural networks directly approximate inference solutions?_

**Challenge.** Finding the most probable explanation (MPE) is NP-hard in general, and it becomes especially difficult in large, high-treewidth models. Many applications ask closely related queries on the same model.

**Approach.** We treat inference itself as a learnable mapping or sampling distribution. Given a probabilistic model and evidence, a neural network predicts a solution or draws candidate assignments from a learned proposal. When additional accuracy is required, self-supervised optimization at inference time can refine the prediction or proposal.

**Established.** Neural solvers for marginal MAP, constrained MPE, and arbitrary MPE queries, as well as amortized neural sampling from power distributions for MPE inference. Our library [NeuPI](/projects/neupi/) ([documentation](https://neupi.readthedocs.io/en/latest/)) implements neural inference methods from this line of work.

{% include research/papers.liquid keys="malhotra2027learning, pmlr-v258-arya25a, arya2024_nn_mpe_nips, arya_2024_solveconstraineda, arya_2024_networkapproximatorsa" %}

{% include research/demo.liquid id="neural-inference" %}

## Neural-Augmented Classical Probabilistic Inference

_How can learning augment classical inference algorithms without replacing them?_

**Challenge.** A learned bound that is too low can make an exact solver discard the best solution. Learned components need clear statements about what is guaranteed and what is only likely.

**Approach.** We preserve the structure of classical inference algorithms and add learned components that improve their computational behavior, such as warm starts, conditioning decisions, branching and node-selection heuristics, bounds, or guidance for local search. The structure, guarantees, or certificates of the underlying solver are retained when applicable.

**Established.** Learned conditioning strategies, local-search guidance, and two kinds of upper bounds: valid by construction, and calibrated to hold with high probability at each search node.

{% include research/figure.liquid src="/assets/img/publication_preview/L2C.png" width=1595 height=403 alt="L2C network: variable and evidence embeddings pass through multi-head attention and residual blocks to an optimality head and a simplification head." caption="L2C scores assignments twice: whether they are part of an optimal solution, and how much they simplify the rest." %}

{% include research/papers.liquid keys="vyas2026learning, vyas2026neural, malhotra2025learning, malhotra2026learningguidelocalsearch" %}

{% include research/demo.liquid id="l2c" %}
{% include research/demo.liquid id="dual-bounds" %}

## Optimization-Based Structured Inference

_How can optimization reason over dependencies that were learned from data?_

**Challenge.** The labels of an image or a video depend on one another. A classifier can miss a label that the other labels suggest.

**Approach.** We develop multi-label classifiers, and optimization-based inference methods that explicitly reason over learned dependencies between labels.

**Established.** Inference schemes based on local search and integer linear programming for deep dependency networks, and a kernel-based random vector functional link classifier for multi-label classification that trains in one non-iterative step.

<div class="rs-figure-pair" markdown="0">
{% include research/figure.liquid src="/assets/img/research/ddn-example.webp" width=1200 height=743 alt="Baseball image in which the classifier is confident about person and baseball glove but not sports ball; inference over the deep dependency network recovers sports ball." caption="Inference over learned label relationships recovers a concealed object." %}
{% include research/figure.liquid src="/assets/img/publication_preview/ddn_main_figure.png" width=1122 height=886 alt="Deep dependency network: a neural network turns video frames into features, and a dependency layer of sigmoid units models each label given the features and the other labels." caption="Deep dependency network for multi-label video classification." %}
</div>

{% include research/papers.liquid keys="pmlr-v238-arya24a, 9207436" %}

{% include research/demo.liquid id="ddn" %}

For [explainable activity recognition](/research/structured-multimodal-intelligence/#explainable-activity-recognition), we feed the output of a deep model into a tractable probabilistic model and perform joint inference over the combined model.

{% include research/papers.liquid keys="Explainable_AI_TiiS" %}
