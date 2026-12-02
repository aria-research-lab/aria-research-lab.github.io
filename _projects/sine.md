---
layout: project
project_id: sine
title: "SINE"
subtitle: Scalable MPE Inference for Probabilistic Graphical Models using Advanced Neural Embeddings
seo: { title: "SINE: Scalable MPE Inference for Probabilistic Graphical Models using Advanced Neural Embeddings" }
description: Neural MPE solver that embeds the graphical model's structure and parameters, with two methods for discretizing the network's continuous outputs.
img: assets/img/projects/sine/hypergraph.png
img_alt: The same nine-variable graphical model drawn as a graph with pairwise edges and as a hypergraph whose colored regions are the cliques
importance: 6
research_areas: [Neuro-Symbolic Reasoning and Probabilistic Inference]
artifact_types: [algorithm]
tasks: [mpe]
publications: [pmlr-v258-arya25a]
frameworks: [PyTorch, Lightning]
license: MIT
search_terms: [Python, hypergraph neural network, discretization, k-nearest binary vectors, OAUAI, oracle, self-supervised, UAI]
links:
  - { kind: code, url: "https://github.com/Shivvrat/SINE-Advanced-Embedding-And-Discretization-For-MPE-in-PGMs" }
  - { kind: docs, url: "https://neupi.readthedocs.io/en/latest/examples/discretization.html", label: Discretization walkthrough }
  - { kind: library, url: "https://neupi.readthedocs.io/en/latest/", label: NeuPI library (discretization) }
  - {
      kind: reproduce,
      url: "https://github.com/Shivvrat/SINE-Advanced-Embedding-And-Discretization-For-MPE-in-PGMs#usage",
      label: Running experiments,
    }
relations:
  - { kind: partly_in, id: neupi, note: "the two discretization methods, not the hypergraph embedding" }
  - { kind: related, id: itself, note: the SINE methods are compatible with its test-time refinement }
---

SINE is a neural approach for **Most Probable Explanation (MPE)** inference in discrete probabilistic graphical models (PGMs).
It trains neural networks that, given an evidence assignment, output a high-quality assignment for the remaining variables in **one forward pass**, while explicitly leveraging the **structure** and **parameters** of the underlying PGM and using advanced **discretization** schemes.

## Overview

The main entry point is `main.py` in the `mpe_advanced_models/model_1/src` directory.
It configures the experiment, builds data loaders and models, and runs training and evaluation.

Core limitations addressed compared to prior neural MPE methods:

- **Richer embeddings**: SINE embeds both **query variables** and the **graphical model structure/parameters** into expressive feature representations.
- **Better discretization**: Instead of naive thresholding, it explores the space of nearby discrete solutions and/or uses oracle-style reasoning over uncertain variables.

## Main Components

- **ConfigManager**: Handles configuration settings and initializes the experiment environment.
- **DataManager**: Manages data loading and preprocessing.
- **ModelManager**: Instantiates the neural model (NN or Transformer) and its optimizer/scheduler.
- **Trainer**: Runs training and testing loops, logging metrics and saving checkpoints.

These live under `mpe_advanced_models/model_1/src` (e.g., `util_classes/config.py`, `util_classes/data_manager.py`, `util_classes/model_manager.py`, `trainer.py`).

## Embedding Types

The `--embedding-type` flag (defined in `utils_folder/arguments.py`) controls how queries are embedded:

- **`discrete`** (baseline)
  - Simple discrete embedding for input variables.
  - Uses only query and evidence information to predict unobserved variables.
- **`hgnn`** (Hypergraph Neural Network)
  - Builds a hypergraph over variables/factors to capture higher-order interactions.
  - Incorporates both PGM structure and parameters into the embedding, giving significantly richer context.

## Binarization / Thresholding Methods

The `--threshold_type` flag controls how continuous network outputs are turned into discrete assignments:

- **`basic`**
  - Standard fixed-threshold binarization (default 0.5).
  - Fast but can be suboptimal due to the non-convex loss landscape.
- **`knearest_binary_vectors`**
  - The paper's k-Nearest method: searches a set of nearby binary vectors around the continuous output.
  - Picks high-scoring candidates under the PGM, improving MPE quality.
- **`branch_and_bound`**
  - The paper's Oracle-Assisted Uncertainty-Aware Inference (OAUAI).
  - Adds the confidently predicted variables to the evidence and asks an MPE oracle for the rest. The experiments use AND/OR branch and bound (AOBB) as the oracle.
- **`knearest_binary_vectors,branch_and_bound`**
  - Runs both methods and keeps the better solution for each query.

These correspond to the different discretization strategies evaluated in the SINE paper.
NeuPI also has the two methods, as `KNearestDiscretizer` and `OAUAI`. It does not have the hypergraph embedding, so use this repository for the full method.

## Usage

From inside `mpe_advanced_models/model_1`:

```bash
python src/main.py [arguments]
```

**Important arguments** (see `utils_folder/arguments.py` for the full list):

- `--model` : `nn` or `transformer` (neural architecture).
- `--pgm` : Type of graphical model: `bn`, `mn_pairwise`, or `mn_higher_order`.
- `--dataset` : Specific dataset/benchmark instance.
- `--task` : Inference task; `mpe` is the only choice.
- `--embedding-type` : `discrete` or `hgnn`.
- `--threshold_type` : `basic`, `knearest_binary_vectors`, `branch_and_bound`, or the combined option.
- `--experiment-dir` : Output directory for logs, metrics, and checkpoints.

### Example command

```bash
python src/main.py \
  --no-debug \
  --query-prob <query_prob> \
  --model <nn|transformer> \
  --dataset <dataset_name> \
  --task mpe \
  --partition_type <partition_type> \
  --embedding-type <discrete|hgnn> \
  --experiment-dir <experiment_dir> \
  --pgm <bn|mn_pairwise|mn_higher_order> \
  --threshold_type <basic|knearest_binary_vectors|branch_and_bound|knearest_binary_vectors,branch_and_bound>
```

## Probabilistic Graphical Models

The code uses benchmark models from the **UAI 2006** and **UAI 2022** inference competitions.
You should download these models and place them in the appropriate dataset folders used by the code:

- UAI 2006 benchmark models from `https://sli.ics.uci.edu/~ihler/uai-data/index.html`
- UAI 2022 benchmark models from `https://uaicompetition.github.io/uci-2022/results/benchmarks/`

These are public benchmark repositories for research use.

## Installation & Environment

The recommended setup uses Conda:

```bash
conda env create -f sine_mpe.yml
conda activate mmap-advanced
```

The environment includes PyTorch (with CUDA support if available), Lightning, and supporting libraries.

## Running Experiments & Outputs

1. **Install dependencies** using Conda (see above).
2. **Prepare datasets** by downloading UAI benchmark PGMs into the expected folders.
3. **Choose configuration** via command-line arguments (model, dataset, embedding, thresholding, etc.).
4. **Run** `src/main.py` and monitor logs for training and evaluation metrics.

All runs write to the experiment directory specified by `--experiment-dir`, including:

- Logs and scalar metrics over epochs.
- Model checkpoints (for restarting or analysis).
- Any additional artifacts produced by the trainer/evaluator.

## Notes

- Built on **PyTorch** and **Lightning** for scalable training.
- Designed for **GPU acceleration**; make sure you have a CUDA-capable setup if running large benchmarks.
- The framework is intended for research: it exposes many knobs for experimenting with embeddings and discretization schemes for MPE in PGMs.
