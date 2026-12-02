---
layout: project
project_id: ss-cmpe
title: "SS-CMPE"
subtitle: Learning to Solve the Constrained Most Probable Explanation Task
seo: { title: "SS-CMPE: Learning to Solve the Constrained Most Probable Explanation Task" }
description: Self-supervised training of neural networks that solve constrained MPE queries in probabilistic graphical models, without precomputed solutions.
img: assets/img/publication_preview/cmpe.png
img_alt: Example constrained MPE problem defined by two Markov networks over the same four variables
importance: 9
research_areas: [Neuro-Symbolic Reasoning and Probabilistic Inference]
artifact_types: [algorithm]
tasks: [constrained-mpe]
publications: [arya_2024_solveconstraineda]
search_terms:
  [
    Python,
    NeuPI,
    CMPE,
    self-supervised,
    constrained optimization,
    adversarial examples,
    Markov networks,
    tractable probabilistic circuits,
    Lagrangian,
  ]
license: MIT
links:
  - { kind: code, url: "https://github.com/Shivvrat/SS-CMPE" }
  - { kind: library, url: "https://neupi.readthedocs.io/en/latest/", label: NeuPI library (shared components) }
  - { kind: reproduce, url: "https://github.com/Shivvrat/SS-CMPE/blob/main/ssl_pgm/pgm_Readme.md", label: Markov network and circuit experiments }
  - { kind: reproduce, url: "https://github.com/Shivvrat/SS-CMPE/blob/main/ssl_adv/adv_Readme.md", label: Adversarial example experiments }
relations:
  - { kind: components_in, id: neupi, note: "solver, trainer, and inference, not the constrained losses" }
---

SS-CMPE is a self-supervised learning framework for solving the **Constrained Most Probable Explanation (CMPE)** task in probabilistic graphical models (PGMs).
Given an evidence assignment and a hard constraint, SS-CMPE trains a neural network that directly outputs near-optimal solutions to the constrained inference problem, without requiring any pre-computed CMPE labels.

## Problem Setting

- **Models**: Two log-linear models / Markov networks `f(x, y)` and `g(x, y)` defined over random variables `X` (evidence) and `Y` (decision variables).
- **Task (CMPE)**: For a given evidence assignment `x` and threshold `q`, find `y` that
  - maximizes `f(x, y)`
  - subject to the constraint `g(x, y) ≤ q`.
- **Goal**: Learn a neural network that, given `x`, outputs `y` that approximately solves this constrained optimization problem.

## Key Ideas

- **Self-supervised training**: The PGMs `f` and `g` provide the training signal; no ground-truth CMPE solutions are needed.
- **CMPE-aware loss**: A custom loss derived from first principles:
  - pushes **infeasible** predictions towards the feasible region (`g(x, y) ≤ q`), and
  - improves the **objective value** `f(x, y)` when the constraint is already satisfied.
- **Beyond Lagrangian baselines**: Unlike standard (Augmented) Lagrangian relaxations, the proposed loss is tailored to CMPE and is not limited by duality gaps on these non-convex problems.

## Implementation & Structure

The code is organized around self-supervised training of neural solvers for CMPE on different classes of PGMs and benchmarks.  
`ssl_pgm/` and `ssl_adv/` each have scripts and a README.

- **`ssl_pgm/`**: High tree-width Markov networks and tractable probabilistic circuits
  - Scripts for the ILP solver, the supervised baselines, the penalty and PDL self-supervised baselines, and both SS-CMPE losses.
  - Start with `ssl_pgm/pgm_Readme.md`.
- **`ssl_adv/`**: Adversarial example generation
  - CMPE used to generate adversarial examples for a trained classifier.
  - Start with `ssl_adv/adv_Readme.md`.

The two folder descriptions are swapped in the repository's top-level README. The readme inside each folder is correct and has the **exact commands**.

NeuPI provides the shared components (neural solver, trainer, inference engine, and discretizers). Release 1.5.0 does not include the constrained losses, so use this repository for them.

## Running Experiments (High-Level)

- **Choose a task**: CMPE on circuits and Markov networks (`ssl_pgm`) or adversarial example generation (`ssl_adv`).
- **Follow the local README**:
  - dataset preparation (`ssl_pgm`; its README refers to a `datasets.zip` that is not in the repository),
  - command-line hyperparameters,
  - training and evaluation scripts.
- **Evaluation criteria in the paper**: optimality gap, percentage of constraint violations, and training and inference times.

## Applications

- **Neuro-symbolic inference**: Enforce logical or weighted constraints `g(x, y) ≤ q` while predicting with a neural model `f(x, y)`.
- **Robust and constrained reasoning in PGMs**: Decision-preserving MPE, robust estimation, and nearest-assignment problems can be cast as CMPE.
- **Simulation-to-real transfer**: Encode abstract knowledge or physics from simulators into `g`, so that CMPE can enforce those constraints when making predictions with a data-driven `f`.
