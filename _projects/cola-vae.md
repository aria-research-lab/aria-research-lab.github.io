---
layout: project
project_id: cola-vae
title: "CoLa-VAE"
subtitle: Cell-Cell Communication-Aware Variational Autoencoder
seo: { title: "CoLa-VAE: Cell-Cell Communication-Aware Variational Autoencoder" }
description: Variational autoencoder that uses ligand-receptor communication structure to learn latent representations and denoise single-cell and spatial transcriptomic data.
img: assets/img/publication_preview/CoLaVAE.png
img_alt: CoLa-VAE architecture with an encoder, a communication-aware latent space, a decoder, and an iterative cell-cell communication update loop
importance: 4
research_areas: [AI for Scientific Discovery]
artifact_types: [algorithm]
tasks: [single-cell-denoising]
publications: [Chen2026.03.28.715052.CCC]
frameworks: [PyTorch, Scanpy, AnnData]
search_terms:
  [
    Python,
    variational autoencoder,
    VAE,
    scRNA-seq,
    single-cell,
    spatial transcriptomics,
    ligand-receptor,
    cell-cell communication,
    CellChat,
    CellPhoneDB,
    bioinformatics,
  ]
license: MIT
requirements: Python 3.10, GPU-enabled PyTorch
links:
  - { kind: code, url: "https://github.com/Yeqing95/CoLa-VAE" }
  - { kind: quickstart, url: "https://github.com/Yeqing95/CoLa-VAE#quick-start" }
---

CoLa-VAE is a cell-cell communication-aware Variational Autoencoder (VAE) that jointly learns low-dimensional latent representations and denoised expression profiles from sparse single-cell RNA sequencing (scRNA-seq) and spatial transcriptomic data.

Single-cell RNA sequencing provides a detailed view of cellular heterogeneity, but sparsity and dropout noise make downstream analyses less reliable. CoLa-VAE incorporates ligand-receptor communication topology through dynamic graph Laplacian regularization, so that estimates of how cells signal to one another guide both the latent space and the denoised expression.

## Motivation & Background

- **Effect on communication analysis**: Ligand-receptor based cell-cell communication inference relies on accurate expression levels, so missing ligand or receptor expression can cause substantial false negatives.
- **Core Innovation**: Rather than treating denoising as a secondary output of representation learning, CoLa-VAE dynamically couples representation learning, denoising, and communication network structure into a unified generative model.

## Key Ideas

- **Dynamic Graph Laplacian Regularization**: Leverages ligand-receptor interactions across cells to build an intercellular communication topology, regularizing both latent representations and expression reconstruction.
- **Iterative Communication Refinement**: Uses denoised expression matrices to iteratively update communication estimates, which in turn refine the geometric organization of the latent space.
- **Improved Downstream Biological Discovery**:
  - Detection of robust differential cell-cell communication programs.
  - Mitigation of batch-associated variation.
  - Enhanced spatial transcriptomic deconvolution when spatially constrained communication structure is incorporated.

## Quick Start

```bash
git clone https://github.com/Yeqing95/CoLa-VAE.git
cd CoLa-VAE
conda env create -f environment.yml
conda activate colavae
```

The input is an AnnData `.h5ad` file with cells as rows and genes as columns. The README lists the run command, its options, and the available communication scoring methods (`cellchat`, `cellphonedb`, `italk`, `cytotalk`). The script `run_CoLa_VAE.py` is in the `src/` folder.
