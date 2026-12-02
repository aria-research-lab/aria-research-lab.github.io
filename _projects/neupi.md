---
layout: project
project_id: neupi
title: NeuPI
subtitle: A Library for Neural Probabilistic Inference
seo: { title: "NeuPI: A Library for Neural Probabilistic Inference" }
description: PyTorch library for training neural solvers for MPE, constrained MPE, and marginal MAP queries, using the probabilistic model itself as the supervisory signal.
img: assets/img/projects/neupi/nn_pipeline.png
img_alt: NeuPI pipeline from a probabilistic model and query, through embedding, a neural network, and self-supervised training, to inference and discretization
importance: 1
featured: 1
research_areas: [Neuro-Symbolic Reasoning and Probabilistic Inference]
artifact_types: [library]
tasks: [mpe, marginal-map, constrained-mpe]
publications: [arya2024_nn_mpe_nips, arya_2024_networkapproximatorsa, pmlr-v258-arya25a, arya_2024_solveconstraineda]
frameworks: [PyTorch, Python]
search_terms:
  [
    neural probabilistic inference,
    probabilistic graphical models,
    PGM,
    probabilistic circuits,
    sum-product networks,
    Markov networks,
    Bayesian networks,
    MADE,
    self-supervised,
    amortized inference,
    test-time refinement,
  ]
license: MIT
requirements: Python 3.9+, PyTorch; binary variables
links:
  - { kind: docs, url: "https://neupi.readthedocs.io/en/latest/" }
  - { kind: code, url: "https://github.com/Shivvrat/NeuPI" }
  - { kind: quickstart, url: "/projects/neupi/#quick-start" }
  - { kind: docs, url: "https://neupi.readthedocs.io/en/latest/api_reference.html", label: API reference, detail_only: true }
  - { kind: docs, url: "https://neupi.readthedocs.io/en/latest/examples.html", label: Example notebooks, detail_only: true }
  - { kind: package, url: "https://pypi.org/project/neupi/" }
  - { kind: archive, url: "https://zenodo.org/doi/10.5281/zenodo.15873631", label: Zenodo archive, detail_only: true }
citation_bibtex: |
  @misc{aryaNeuPILibraryNeural2025,
    title = {{NeuPI}: {A} library for neural probabilistic inference},
    copyright = {MIT License},
    shorttitle = {{NeuPI}},
    url = {https://zenodo.org/doi/10.5281/zenodo.15873631},
    publisher = {Zenodo},
    author = {Arya, Shivvrat and Rahman, Tahrima and Gogate, Vibhav},
    doi = {10.5281/ZENODO.15873631},
  }
citation_note: Please also cite the papers for the methods you use.
---

NeuPI is a PyTorch-based library for solving inference tasks in Probabilistic Models (PMs) using neural network solvers.
It provides a modular, self-supervised framework where the probabilistic model itself supplies the supervisory signal, eliminating the need for labeled training data.

NeuPI trains neural solvers to answer queries such as Most Probable Explanation (MPE), Constrained MPE, and Marginal MAP by directly maximizing the log-likelihood of the solutions they propose.

## Key Features

- **Self-supervised training**: Train neural solvers using only the probabilistic model; no labeled data is required.
- **Advanced inference**: Includes the ITSELF (Inference Time Optimization using SELF-Supervised Loss) engine for test-time refinement.
- **Teacher-student training**: `GUIDETrainer` trains the network from labels found by a teacher network fitted to each mini-batch with ITSELF.
- **Discretization**: Offers `ThresholdDiscretizer`, `KNearestDiscretizer`, and `OAUAI` for turning continuous outputs into high-scoring discrete assignments.
- **Probabilistic models**: Markov and Bayesian networks in UAI format, sum-product networks, and MADE. All variables must be binary. Marginal MAP is supported for probabilistic circuits only.
- **Constrained MPE**: Release 1.5.0 does not include the constrained losses; they are in the [SS-CMPE repository](https://github.com/Shivvrat/SS-CMPE).
- **SINE**: both discretization methods of the SINE paper are included. Its hypergraph embedding is in the [SINE repository](https://github.com/Shivvrat/SINE-Advanced-Embedding-And-Discretization-For-MPE-in-PGMs).
- **Extensible design**: Register custom components through the built-in factory system.

## Quick Start

Install PyTorch first, with GPU support if you want to use it. Then:

```bash
pip install neupi
```

This example, shortened from the repository README, trains a solver and answers test queries. It reads a model from the `examples/` folder, so run it from a clone of the repository.

```python
import torch
from torch.utils.data import DataLoader
import neupi

pgm = neupi.ProbabilisticGraphicalModel("examples/networks/mn/Grids_17.uai")
num_vars = pgm.num_variables

# Queries: evidence values from samples (here random), 40% of the variables are query variables
samples = torch.randint(0, 2, (1000, num_vars))
train = neupi.QueryDataset.from_split(samples[:900], query_ratio=0.4, seed=0)
test = neupi.QueryDataset.from_split(samples[900:], query_vars=train.query_mask[0].nonzero().flatten())

# Train a solver
model = neupi.MLP([128, 64], num_vars, neupi.DiscreteEmbedder(num_vars))
optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)
trainer = neupi.SelfSupervisedTrainer(model, pgm, neupi.mpe_log_likelihood_loss, optimizer)
trainer.fit(DataLoader(train, batch_size=64, shuffle=True), num_epochs=5)

# Answer the test queries
engine = neupi.SinglePassInferenceEngine(model, neupi.KNearestDiscretizer(pgm, k=10))
solution = engine.run(DataLoader(test, batch_size=100))["final_assignments"]
```

## Conceptual Workflow

1. **Load a probabilistic model (PM)**  
   Use an evaluator such as `ProbabilisticGraphicalModel` or `SumProductNetwork` to score complete assignments via log-likelihood.
   This evaluator defines the objective; the training loss is the negative log-likelihood of the assignment proposed by the neural solver.

2. **Define a neural solver and embedder**  
   Specify a neural architecture (e.g., an MLP) that takes an inference query (evidence variables, query variables, evidence values) and outputs a candidate solution.
   Use an embedder such as `DiscreteEmbedder` to map the raw query into feature tensors suitable for the network.

3. **Train with `SelfSupervisedTrainer`**  
   The trainer queries the solver for a solution, scores it with the PM evaluator, and backpropagates the negative log-likelihood to update the network.

4. **Perform inference**
   - `SinglePassInferenceEngine`: one forward pass for fast MPE / MMAP inference.
   - `ITSELF_Engine`: test-time self-supervised fine-tuning for each query, improving solution quality by iteratively optimizing against the PM.

5. **Discretize the output**  
   Convert continuous probabilities into binary assignments using:
   - `ThresholdDiscretizer` for speed,
   - `KNearestDiscretizer` or `OAUAI` for higher-quality discrete solutions.

## Examples (in the `examples/` directory)

- **Example 1**: Compute the negative log-likelihood (loss) of a solution to an MPE query on Markov Networks (PGMs) and Sum-Product Networks (probabilistic circuits).
- **Example 2**: Train a neural solver for MPE queries on Markov Networks and Sum-Product Networks.
- **Example 3**: Run inference using a trained neural solver on Markov Networks and Sum-Product Networks.
- **Example 4**: Discretize probabilities into binary assignments using `ThresholdDiscretizer`, `KNearestDiscretizer`, and `OAUAI`.

## Recognition

A preliminary version of the NeurIPS 2024 paper behind ITSELF and GUIDE appeared at the [UAI TPM 2024 workshop](https://openreview.net/forum?id=Gn7mpdBqqf) and received the <span class="award-badge"><i class="fa-solid fa-trophy award-icon" aria-hidden="true"></i> Best Paper Award</span> <a href="https://shivvrat.github.io/certificates/tpm_certificate.jpg" target="_blank" rel="noopener noreferrer" class="award-badge award-badge-certificate"><i class="fa-solid fa-certificate award-icon" aria-hidden="true"></i> Certificate</a>

## Implemented Methods and References

| Type        | Component                                          | Primary reference(s)                                                                | Description                                                                                                                                |
| ----------- | -------------------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Trainer     | `SelfSupervisedTrainer`                            | Arya et al., AAAI 2024; Arya et al., NeurIPS 2024; Arya et al., AISTATS 2025 (SINE) | Core self-supervised training loop using negative log-likelihood from a PM evaluator (`ProbabilisticGraphicalModel`, `SumProductNetwork`). |
| Trainer     | `GUIDETrainer`                                     | Arya et al., NeurIPS 2024                                                           | Teacher-student training: a teacher fitted to each mini-batch with ITSELF finds the labels for the student.                                |
| Loss        | `ProbabilisticGraphicalModel`, `SumProductNetwork` | Arya et al., AAAI 2024; Arya et al., NeurIPS 2024; Arya et al., AISTATS 2025 (SINE) | Compute negative log-likelihood for a given probabilistic model; used as the loss signal.                                                  |
| Embedding   | `DiscreteEmbedder`                                 | Arya et al., AAAI 2024; Arya et al., NeurIPS 2024                                   | Creates discrete input representations from variable assignments and bucket information (evidence, query, unobserved).                     |
| Inference   | `SinglePassInferenceEngine`                        | Arya et al., AAAI 2024; Arya et al., AISTATS 2025 (SINE)                            | Single-pass inference pipeline for MPE / MMAP.                                                                                             |
| Inference   | `ITSELF_Engine`                                    | Arya et al., NeurIPS 2024                                                           | Test-time optimization of the network for each query.                                                                                      |
| Discretizer | `ThresholdDiscretizer`                             | Arya et al., AAAI 2024; Arya et al., NeurIPS 2024                                   | Simple threshold-based discretization.                                                                                                     |
| Discretizer | `KNearestDiscretizer`                              | Arya et al., AISTATS 2025 (SINE)                                                    | Beam search over k-nearest binary vectors to find high-quality discrete assignments.                                                       |
| Discretizer | `OAUAI`                                            | Arya et al., AISTATS 2025 (SINE)                                                    | Oracle-based heuristic that focuses queries on variables with highest uncertainty.                                                         |

## Disclaimer

This codebase was developed for research purposes and may not strictly adhere to all production coding guidelines; use at your own risk.

## Acknowledgments

This work was supported in part by the DARPA Perceptually-Enabled Task Guidance (PTG) Program (HR00112220005), the DARPA Assured Neuro Symbolic Learning and Reasoning (ANSR) Program (HR001122S0039), the National Science Foundation grant IIS-1652835, and the AFOSR award FA9550-23-1-0239.
