---
layout: project
project_id: ddn
title: "DDN"
subtitle: Deep Dependency Networks and Advanced Inference Schemes
seo: { title: "DDN: Deep Dependency Networks and Advanced Inference Schemes" }
description: Deep dependency networks for multi-label image and video classification, with local search and integer linear programming inference.
img: assets/img/projects/ddn/dn_main_figure.png
img_alt: Deep dependency network with a neural feature extractor feeding a dependency layer that predicts each label from the others
show_figure: false
importance: 10
research_areas: [Neuro-Symbolic Reasoning and Probabilistic Inference, Structured and Multimodal Intelligence]
artifact_types: [algorithm]
tasks: [multi-label-classification, mpe]
publications: [pmlr-v238-arya24a]
frameworks: [PyTorch]
search_terms:
  [
    Python,
    Deep Dependency Networks,
    dependency networks,
    ILP,
    MILP,
    local search,
    Gibbs sampling,
    Charades,
    TACoS,
    Wetlab,
    MS-COCO,
    PASCAL VOC,
    NUS-WIDE,
    action classification,
  ]
license: MIT
links:
  - { kind: code, url: "https://github.com/Shivvrat/Advanced-Inference-Schemes-for-DDNs" }
  - { kind: demo, url: "/research/#ddn-details-wrapper", label: ILP benchmark explorer }
  - {
      kind: reproduce,
      url: "https://github.com/Shivvrat/Advanced-Inference-Schemes-for-DDNs/blob/main/Methods/MLIC/GETTING_STARTED.md",
      label: Image experiments,
    }
  - {
      kind: reproduce,
      url: "https://github.com/Shivvrat/Advanced-Inference-Schemes-for-DDNs/blob/main/Methods/MLAC/GETTING_STARTED.md",
      label: Video experiments,
    }
---

Deep Dependency Networks (DDNs) combine dependency networks with deep neural architectures to tackle **multi-label classification** on images and videos.

They keep the **easy training** of dependency networks while adding **strong inference** via local search and integer linear programming (ILP), going beyond standard Gibbs sampling.

## Model & Inference

We build a dependency network on top of deep encoders (CNNs / video backbones). For each label $$X_i$$, the network learns a conditional distribution $$P(x_i \mid x_{-i}, e)$$ given the other labels and the features $$e$$ extracted by the neural network.

- **Training**: minimizes the conditional pseudo log-likelihood loss, with one conditional per label.
- **Inference**: we focus on computing the **most probable explanation (MPE)** configuration of labels given the image/video.
- **Schemes supported**:
  - Gibbs sampling
  - Local search–based methods
  - Integer linear programming (ILP)

<div class="row justify-content-sm-center">
  <div class="col-sm-10 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/projects/ddn/dn.png" alt="Comparison of DDN inference schemes on an image with a partly concealed sports ball" title="DDN inference overview" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  Illustration of improvements made by our proposed inference scheme for DDNs. The DDN learns label relationships and the inference scheme leverages them to accurately identify concealed objects, such as the <strong>sports ball</strong>.
</div>

<div class="row justify-content-sm-center">
  <div class="col-sm-10 mt-3 mt-md-0">
    {% include figure.liquid loading="eager" path="assets/img/projects/ddn/dn_main_figure.png" alt="Deep dependency network for multi-label video classification" title="Deep Dependency Network" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  Dependency network for multi-label video classification. The neural network takes video frames as input and outputs features \(e_1,\ldots,e_n\) (red nodes). The sigmoid outputs \(\sigma_1,\ldots,\sigma_n\) of the dependency layer use them to model the local conditional distributions.
</div>

## Annotation Comparison

<div class="row justify-content-sm-center">
  <div class="col-sm-10 mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/projects/ddn/annotations.png" alt="Labels predicted by Q2L and DDN-ILP on MS-COCO images" title="Annotation comparison on MS-COCO" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  Comparison of labels predicted by Q2L and our DDN-ILP scheme on MS-COCO. Labels in bold denote differences when thresholding at 0.5. The first three examples show DDN improving over Q2L; the last (outlined in red in the paper) is a case where DDN is worse.
</div>

## Datasets & Results

We evaluate on:

- **Video**: Charades, TACoS, Wetlab
- **Image**: MS-COCO, PASCAL VOC, NUS-WIDE

The paper reports that:

- **(a)** DDNs with the proposed MILP-based inference are superior to the baseline neural networks on four of the six datasets, and
- **(b)** jointly trained DDNs with the proposed inference are superior to the best neural + Markov network models on all six, although in some cases the results are close.

## Getting the Code

The official implementation includes:

- Joint training of DDNs across all datasets above.
- Implementations of Gibbs sampling, local search, and integer programming inference.
- Conda environment files for Charades, for TACoS and Wetlab, for MS-COCO, for NUS-WIDE and PASCAL VOC, and for the advanced inference schemes.

See the project README, `GETTING_STARTED.md`, and `MODEL_ZOO.md` files in the code repository for:

- Environment setup,
- Sources for the pretrained baseline models, which are hosted by their original authors,
- Scripts for training and running the different inference strategies.
