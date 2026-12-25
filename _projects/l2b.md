---
layout: project
project_id: l2b
title: "L2B"
subtitle: "Learning to Bound: Monotonic, Calibrated Neural Upper Bounds for MPE Inference"
seo: { title: "L2B: Learning to Bound, Monotonic and Calibrated Neural Upper Bounds for MPE Inference" }
description: Neural network that predicts upper bounds for branch-and-bound MPE search in milliseconds. Bounds are monotone in the evidence by construction, and calibration makes them valid with high probability.
img: assets/img/publication_preview/L2B.png
img_alt: L2B pipeline with a network that maps an encoded partial assignment to a bound, calibration by number of assigned variables, and use on a new query
importance: 13
research_areas: [Neuro-Symbolic Reasoning and Probabilistic Inference]
artifact_types: [algorithm]
tasks: [inference-bounds, mpe]
publications: [vyas2026learning]
frameworks: [PyTorch]
search_terms: [Learning to Bound, branch and bound, AOBB, conformal calibration, monotonic neural network, mini-bucket elimination, graphical models]
links:
  - { kind: website, url: "https://akshay25vyas.github.io/learning-to-bound/", label: "First author's project page" }
relations:
  - { kind: related, id: neural-dual-bounds, note: bounds that are valid by construction rather than by calibration }
---

L2B (Learning to Bound) trains a neural network to predict **upper bounds on the Most Probable Explanation (MPE) value** of a probabilistic graphical model (PGM), so that a branch-and-bound solver can prune with bounds that are both tight and cheap.
The network is **monotone in the evidence by construction**, and a **stratified conformal calibration** turns its predictions into bounds that hold with a probability the user chooses.

## Why bounds limit exact search

Exact MPE solvers such as AND/OR Branch-and-Bound (AOBB) compute an upper bound at every search node and prune a subtree when its bound falls below the best solution found so far.
Classical bounds (mini-bucket elimination, MBE, and join graph linear programming, JGLP) are always valid and never increase as variables are assigned, but there is a trade-off: cheap settings give weak bounds, and tight settings cost too much time and memory to evaluate at every node.

L2B moves the cost offline. For each PGM it computes high-quality MBE bounds (i-bound 10, or 6 for object detection and protein folding) on sampled partial assignments, trains a network on them, and then answers each bound query at search time in milliseconds.
A learned predictor has neither property of a classical bound by default, so L2B adds both back.

## Method

- **Training data.** Full assignments are drawn by Gibbs sampling, an evidence size is drawn from an exponential distribution that favors small sizes (search visits many partial assignments near the root), and a random subset of variables becomes the evidence. Each partial assignment is labeled with an MBE upper bound at a high i-bound (Algorithm 1).
- **Monotone in the evidence.** Each variable's value is encoded as a k-hot vector and the unassigned state as all zeros. Lemma 1 shows that this encoding turns monotonicity in the _presence_ of evidence into ordinary monotonicity in the input values, without ordering the values of a variable. A Scalable Monotonic Neural Network with positive weights, batch normalization without affine parameters, and a saturating activation is then monotone in its input; negating its output gives a bound that cannot rise when a variable is assigned.
- **Calibrated validity.** Conformal calibration adds a margin taken from residuals on a held-out calibration set, which gives the finite-sample guarantee that the bound is at least the true MPE value with probability γ, assuming calibration and test queries are exchangeable. Because prediction error depends on how much evidence is set, the margin is computed separately in bins of evidence size (stratified conformal). Margins that differ between bins could break monotonicity when search crosses a bin boundary, so each bin's margin is capped at the previous bin's (Algorithm 2).
- **Use in search.** Inside AOBB the calibrated network replaces MBE or JGLP as the heuristic: at each node the solver encodes the evidence, queries the network, and adds the margin for that evidence size.

## Results

The experiments use 30 PGMs from the UAI inference competitions (Bayesian networks, grids, segmentation, random uniform, WCSP, object detection, and protein folding), 20,000 training examples per PGM, and a separate network for each PGM. Training took under 10 minutes per PGM on one NVIDIA V100 GPU.

### Tighter bounds in milliseconds

Section 5 reports the calibrated bounds against MBE at i-bound 4 (relative gap to the true MPE value; full results in the paper's Table 15):

- **Bayesian networks:** gaps of 0.02-0.08 against 0.19-0.45 for MBE (5-10× tighter), with empirical coverage 0.96-1.00 at γ = 0.95 and 1.00 at γ = 0.999.
- **Random uniform:** 0.02-0.03 against 0.15-0.29 (5-14× tighter).
- **Segmentation:** 0.06-0.07 against 0.46-0.49 (7× tighter).
- **Grids:** comparable to MBE; JGLP is tighter on grids but costs 10-300× more time.

The neural bounds take 0.001-0.4 seconds per query, against seconds to minutes for the classical methods.
One expected exception: on `grid80x80.f10` at γ = 0.95 the coverage is 0.17; at γ = 0.999 it returns to 1.00.

### No order violations along search paths

For each PGM, 100 parent-child pairs (the child assigns one more variable) were checked for a child bound above its parent's (paper, Table 2).
L2B's monotone network (SMNN) is compared with an unconstrained network (UMLP) trained on the same data with the same calibration.

| Family            |    Pairs | UMLP raw | UMLP calibrated | SMNN raw | SMNN calibrated |
| ----------------- | -------: | -------: | --------------: | -------: | --------------: |
| Bayesian networks |      600 |      203 |             213 |        0 |               0 |
| Grids             |      700 |      145 |             150 |        0 |               0 |
| Segmentation      |      300 |       65 |              66 |        0 |               0 |
| Random uniform    |      700 |      110 |             111 |        0 |               0 |
| WCSP              |      300 |      117 |             114 |        0 |               0 |
| Object detection  |      200 |      118 |              92 |        0 |               0 |
| Protein folding   |      200 |       91 |              77 |        0 |               0 |
| **All**           | **3000** |  **849** |         **823** |    **0** |           **0** |

Calibration does not repair an unconstrained network: it adds an offset per node and cannot restore an ordering the network did not produce.

### Better solutions inside branch-and-bound

AOBB with the learned bound was compared with AOBB using MBE at i-bound 4, at the same wall-clock budget. The table gives the relative MPE improvement Δ, the MPE found with the network minus the MPE found with MBE, divided by the absolute value of the MPE found with MBE, at γ = 0.999; positive values mean the network-guided search found a better solution (paper, Table 3, which also reports γ = 0.95 and 5 minutes).

| Instance | Induced width | SMNN, 1 min | SMNN, 10 min | UMLP, 1 min | UMLP, 10 min |
| -------- | ------------: | ----------: | -----------: | ----------: | -----------: |
| rus2_1   |           105 |     −0.2629 |      +0.0225 |     −0.3020 |      −0.1399 |
| rus3_1   |            96 |     +0.0017 |      +0.0017 |     +0.0017 |      +0.0020 |
| rus3_3   |            98 |     +0.0032 |      +0.0032 |     +0.0030 |      +0.0077 |
| rus4_3   |           100 |     −0.0142 |      +0.0567 |     −0.3726 |      −0.3409 |
| rus5_3   |           100 |     −0.2209 |      +0.0074 |     −0.5288 |      −0.3125 |
| rus6_1   |            98 |           – |      +0.0500 |     −0.3377 |      −0.3581 |
| rus7_1   |            99 |     +0.0492 |      +0.0399 |     −0.8649 |      −0.3850 |
| g80.f5w  |            89 |     +0.0135 |      +0.0118 |           – |      +0.0111 |
| g80.f10  |            66 |     +0.0141 |      +0.0134 |           – |      +0.0134 |
| g40.f10w |            63 |     +0.0157 |      +0.0155 |     +0.0157 |      +0.0155 |
| g40.f2   |            30 |     +0.0189 |      +0.0184 |     +0.0189 |      +0.0184 |

After 10 minutes the monotone network improves on MBE on all 11 instances, while the unconstrained network is worse than MBE on five of the seven random uniform instances, even though it often gives tighter bounds one query at a time.
Results for the other families are in the paper's appendix (Tables 11-13).

## Limitations

- **One network per model.** L2B trains a predictor for each PGM with fixed structure and parameters, favoring tight bounds on that model over generalization to new models.
- **The guarantee is per node.** Conformal coverage holds at each search node, not jointly over a whole search path. With pruning, a single node whose bound falls below the true value can prune the optimal subtree; without pruning AOBB stays exact, and in either case it remains anytime and keeps the value of the best solution found.
- **Monotonicity costs some coverage.** Capping the per-bin margins lowers the mean worst-bin calibration coverage from 1.000 to 0.674 at γ = 0.999, although 22 of the 30 PGMs still keep test coverage above 0.999.
- **Labels are expensive to compute.** Each training label is an MBE bound at i-bound 10 (6 on the two hardest families), which takes 0.5-300 seconds per query; the cost is paid once, offline.
