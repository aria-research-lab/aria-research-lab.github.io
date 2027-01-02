---
layout: project
project_id: power-sampling
title: "Learning to Sample from Power Distributions"
subtitle: "Learning to Sample from Power Distributions for Amortized MPE Inference in Probabilistic Graphical Models"
seo: { title: "Learning to Sample from Power Distributions for Amortized MPE Inference (ICLR 2027)" }
description: Neural sampler, trained once per graphical model without labeled solutions, that draws high-probability assignments for new evidence by learning the power distributions of the model's posterior.
img: assets/img/publication_preview/PowerSampling.png
img_alt: Completions of partially observed Fashion-MNIST images of a trouser and an ankle boot at powers 0.5, 1, 4, and 8, next to the ground truth and the incomplete image; higher powers give cleaner completions
importance: 16
research_areas: [Neuro-Symbolic Reasoning and Probabilistic Inference]
artifact_types: [algorithm]
tasks: [mpe]
publications: [malhotra2027learning]
search_terms:
  [
    power sampling,
    power distribution,
    power tempering,
    amortized sampling,
    neural sampler,
    reverse KL,
    REINFORCE,
    annealed sequential Monte Carlo,
    SMC,
    branch and bound,
    graphical models,
  ]
relations:
  - { kind: related, id: sine, note: its factor encoding is the basis of the sampler's architecture }
---

This method trains a neural sampler for **repeated most probable explanation (MPE) queries on a fixed probabilistic graphical model (PGM)**.
For each new evidence configuration, the sampler draws assignments to the remaining variables, and the highest-scoring draw is the answer.
It learns to sample from the **power family** P<sub>β</sub>(**q** | **e**) ∝ P(**q** | **e**)<sup>β</sup>: at β = 1 this is the posterior, and larger β keeps the order of assignments but concentrates probability on the high-probability ones, reaching the MPE assignments as β → ∞.

## Why sample for MPE

Finding the MPE assignment is NP-hard in general, and in many applications the same PGM is queried again and again under changing evidence.
Classical algorithms such as branch-and-bound solve these queries independently, repeating substantial computation as the evidence changes; an amortized method learns computation that it reuses across queries.

A general-purpose sampler has to represent the whole conditional distribution, which MPE does not need.
Raising β lets a sampler put more weight on the configurations that matter for MPE, at a cost: larger β increases concentration around high-probability modes but can reduce coverage of distinct modes in multimodal PGMs.
High powers are also hard for classical samplers: as probability mass concentrates, moves between modes become unlikely, which slows the mixing of MCMC and degenerates the importance weights of annealing and sequential Monte Carlo (SMC).
The target is available only through its unnormalized score, and exact MPE labels would require solving the NP-hard problem itself.

The figure above is the paper's illustration on a PGM fitted to Fashion-MNIST: one amortized sampler completes partially observed images, and increasing β concentrates the completions from broad, noisy samples toward a clean, high-probability completion.

## Method

- **Objective.** The sampler q<sub>θ</sub> minimizes the reverse Kullback-Leibler divergence KL(q<sub>θ</sub> ‖ P<sub>β</sub>). Reverse KL is mode-seeking, which suits MPE, and the normalizing constant drops out: training needs only samples from the sampler and the PGM's unnormalized score, with no labeled MPE solutions and no samples from the target.
- **Masked-reveal sampler.** With the evidence fixed and the query variables masked, the sampler reveals the variables over a fixed number of steps in an order drawn at random, predicting a distribution for the newly revealed variables at each step from the current partial assignment and the evidence.
- **Factor-reading network.** The sampler is a message-passing network on the PGM's factor graph that reads the numerical factor potentials, so it sees the soft costs and hard constraints of assignments and not only the graph's connectivity. It follows SINE's factor encoding, with iterated message passing and a per-variable reveal head.
- **Training.** The objective is optimized on-policy with the REINFORCE estimator and a batch-mean baseline. Training evidence comes from complete assignments drawn by Gibbs sampling, with a random subset of variables kept as evidence.
- **Power curriculum.** Instead of conditioning one network on β, training ramps β to each target power, holds it there to convergence, and saves a checkpoint before moving on. One training run therefore produces one sampler per target power.
- **Inference.** Once trained on a PGM, the sampler is reused for unseen evidence: it draws samples and returns the highest-scoring assignment. Optional test-time refinement continues to optimize the same objective on the individual query.

## Results

The main evaluation uses nine fixed PGMs from three families: grids (Grid-20, Grid-40, Grid-80) and graph-coloring weighted constraint satisfaction problems (Le450-2, Le450-3, Le450-4) from UAI inference competition benchmarks, and synthetic spin glasses on 6-regular graphs (Glass-400, Glass-800, Glass-1200).
One sampler is trained per PGM (a six-layer message-passing network of width 64, on one NVIDIA A40 GPU), and every result is on 100 test queries whose evidence was not seen in training.
Each table gives the mean over those queries of the best log P(**q**, **e**) a method finds; higher is better.

### One sample beats the neural baselines

The paper's Table 2 compares the sampler's best of K samples with three neural MPE solvers, SSMP, SINE, and GUIDE.
A single sample (K = 1) already exceeds every baseline on all nine instances, and more samples improve it further.

| Family     | Instance   |   SSMP |   SINE |  GUIDE | Ours, K = 1 | Ours, K = 32 |
| ---------- | ---------- | -----: | -----: | -----: | ----------: | -----------: |
| Grids      | Grid-20    |  536.1 |  522.5 |  546.3 |       620.5 |        621.9 |
| Grids      | Grid-40    |   2406 |   2210 |   2339 |      2661.8 |       2664.6 |
| Grids      | Grid-80    |   9790 |   8600 |   9371 |     10722.7 |      10727.9 |
| Spin glass | Glass-400  |  535.1 |  549.4 |  588.7 |       733.6 |        742.9 |
| Spin glass | Glass-800  |   1164 |   1102 |   1208 |      1471.3 |       1486.1 |
| Spin glass | Glass-1200 |   1783 |   1653 |   1821 |      2221.1 |       2237.2 |
| Coloring   | Le450-2    | −20636 | −21305 | −20808 |      −18267 |       −18251 |
| Coloring   | Le450-3    | −11458 | −11484 | −11490 |       −8617 |        −8597 |
| Coloring   | Le450-4    |  −6804 |  −6925 |  −5886 |       −4319 |        −4225 |

The baselines answer a query in 2-4 ms; one sample from the sampler takes 41-82 ms, and 32 samples take 156-1117 ms (same table).

### Refinement against branch-and-bound

Test-time training fine-tunes the sampler on each query with the same objective, drawing 64 fresh samples per step and keeping the best assignment found.
The paper's Table 3 compares it with two branch-and-bound solvers, toulbar2 and daoopt, and with the neural baselines refined by ITSELF, under matched 20- and 60-second budgets; the 60-second results are below.

| Instance   | Ours + TTT | toulbar2 |  daoopt | SSMP + ITSELF | SINE + ITSELF | GUIDE + ITSELF |
| ---------- | ---------: | -------: | ------: | ------------: | ------------: | -------------: |
| Grid-20    |      625.4 |    625.1 | 627.4\* |         559.7 |         522.5 |          564.8 |
| Grid-40    |     2673.1 |     2637 |   2679† |        2428.8 |        2209.5 |         2411.4 |
| Grid-80    |    10731.6 |        — |       — |        9869.9 |        8600.3 |         9715.5 |
| Glass-400  |      755.8 |    741.3 |   700.4 |         669.0 |         550.1 |          630.5 |
| Glass-800  |     1506.7 |   1470.3 |       — |        1223.4 |        1101.5 |         1287.3 |
| Glass-1200 |     2268.1 |   2208.6 |       — |        1867.5 |        1653.1 |         1947.7 |
| Le450-2    |     −18214 |   −20422 |       — |        −20331 |        −21263 |         −20419 |
| Le450-3    |      −8469 |   −10041 |       — |        −11143 |        −11481 |         −11009 |
| Le450-4    |      −3967 |    −5145 |       — |         −6484 |         −6924 |          −5523 |

— no feasible solution within the budget; \* a proven optimum; † a mean over only the 72 of 100 Grid-40 queries that daoopt solved within 60 seconds, so it is not directly comparable.

Refinement gives the best mean over all test queries on all three spin-glass and all three coloring instances.
On Grid-20, daoopt reaches the optimum and the refined sampler stays close; on Grid-80, neither branch-and-bound solver returns a feasible solution within the budget.

### Helping existing solvers

- **Warm-starting annealed SMC.** The curriculum's checkpoints at β = 1, 2, or 4 let annealed SMC start partway along its schedule instead of at β = 0. On the three spin-glass instances, warm starts are substantially better than cold SMC at 5 seconds; at 60 seconds cold SMC slightly exceeds them on Glass-400, while they remain substantially better on Glass-800 and Glass-1200 (Table 4).
- **Guiding branch-and-bound.** Per-variable marginals estimated from the sampler's draws serve as a variable-value ordering heuristic for branch-and-bound MPE in the SCIP solver. On three further instances, this gives the best mean anytime result at 10, 30, and 60 seconds, against SCIP's default ordering and the L2C neural branching heuristic (Table 5).

## Limitations

- **Not a faithful posterior sampler.** The reverse-KL objective is mode-seeking, so the sampler does not faithfully cover the full posterior or power distribution.
- **One sampler per model.** It amortizes across evidence for a single fixed PGM, not across different PGM structures.
- **No guarantee of the global optimum.** Concentrating at a finite power does not guarantee that the sampler recovers the MPE assignment; in multimodal landscapes it may concentrate around a suboptimal basin, which motivates test-time refinement.
