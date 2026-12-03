---
layout: research_direction
direction: neural-combinatorial-optimization
permalink: /research/neural-combinatorial-optimization/
title: Neural Combinatorial Optimization
description: How the ARIA Research Lab uses deep reinforcement learning and graph representation learning for combinatorial optimization over complex networks, with papers, milestones, and an interactive demo.
keywords: neural combinatorial optimization, deep reinforcement learning, influence maximization, fixation maximization, graph optimization, ARIA Research Lab, NJIT
---

{% include projects/pub_index.liquid %}

We develop learning-based methods for solving large-scale combinatorial optimization problems over structured domains. Our research combines deep reinforcement learning and representation learning to learn effective decision policies. A particular focus is graph-structured optimization, where learned representations can exploit topology and problem structure to make efficient sequential decisions. The two lines of work below are parallel: they study different network processes.

{% include research/lead.liquid %}

## Influence maximization

_Which connections should be activated so that information spreads further in a network where users cannot be targeted directly?_

**Challenge.** Privacy limits who can be reached in a closed network. A solution activates many edges, one after another, and the choices interact.

**Approach.** We learn an edge-centric policy that scores candidate edges and activates one at a time.

**Established.** A learned policy for closed networks, compared with four baselines on 20 real-world social networks.

{% include research/papers.liquid keys="arya2025relink" %}

{% include research/demo.liquid id="relink" %}

## Fixation maximization

_Which nodes should receive a selective advantage so that a mutant type is most likely to reach fixation in the whole population?_

**Challenge.** Simulation-based greedy methods need repeated stochastic simulations, which makes them scale poorly.

**Approach.** We train policies with offline simulations, so that the learned knowledge is reused across problem instances.

**Established.** Node-selection policies that transfer from synthetic training graphs to real networks.

{% include research/figure.liquid src="/assets/img/research/leap.webp" width=1200 height=469 alt="Two steps of the positional Moran process on a small network: mutants on activated nodes have a higher fitness, and a node's type spreads to a neighbor." caption="Positional Moran process: activated nodes (yellow) give the mutant type a fitness advantage." %}

{% include research/papers.liquid keys="ghosh2026leap" %}
