---
layout: about
title: ARIA Lab
permalink: /
subtitle: Welcome to the Algorithms and Architectures for Reasoning and Intelligent Automation Lab
description: ARIA Research Lab at NJIT, directed by Dr. Shivvrat Arya, studies trustworthy, structured, and efficient AI, including neuro-symbolic reasoning, probabilistic inference, neural combinatorial optimization, structured and multimodal intelligence, and AI for scientific discovery.
keywords: ARIA Research Lab, ARIA Lab NJIT, Shivvrat Arya, Dr. Shivvrat Arya, NJIT AI lab, NJIT machine learning lab, neuro-symbolic reasoning, probabilistic inference, neural combinatorial optimization, structured multimodal intelligence, AI for scientific discovery, trustworthy AI

# profile:
#   align: right
#   image: prof_pic.jpg
#   image_circular: true # crops the image to make it circular
#   more_info: >
#     <p>GITC 4304</p>
#     <p><a href="https://cs.njit.edu/" target="_blank">Department of Computer Science</a></p>
#     <p>Ying Wu College of Computing</p>
#     <p>New Jersey Institute of Technology</p>
#     <p>Newark, NJ 07102</p>

# selected_papers: true # includes a list of papers marked as "selected={true}"
social: true # includes social icons at the bottom of the page

announcements:
  enabled: true # includes a list of news items
  scrollable: false # controlled inline via Show More News toggle
  limit: # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: false
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

<!-- ## Welcome to the Algorithms and Architectures for Reasoning and Intelligent Automation Lab -->

The ARIA Research Lab in the Department of Computer Science at the Ying Wu College of Computing, New Jersey Institute of Technology (NJIT), led by [Dr. Shivvrat Arya](https://shivvrat.github.io/), develops methods for **trustworthy**, **structured**, and **efficient artificial intelligence**, integrating **learning, reasoning, and optimization** to build AI systems that are interpretable, reliable, and scalable. Our research focuses on foundational advances in **neuro-symbolic reasoning and probabilistic inference** and **neural combinatorial optimization**, alongside applications in **structured and multimodal intelligence** and **AI for scientific discovery**.

## Research Directions

<div class="home-direction-grid">
  <a class="home-direction-card" href="{{ '/research/neurosymbolic-inference/' | relative_url }}">
    <span class="home-direction-name">Neuro-Symbolic Reasoning and Probabilistic Inference</span>
    <span class="home-direction-text">We combine neural networks with symbolic structure, classical algorithms, and mathematical optimization to develop fast, reliable, and scalable methods for probabilistic inference and reasoning under uncertainty.</span>
  </a>
  <a class="home-direction-card" href="{{ '/research/neural-combinatorial-optimization/' | relative_url }}">
    <span class="home-direction-name">Neural Combinatorial Optimization</span>
    <span class="home-direction-text">We design learning-based solvers—integrating deep reinforcement learning, representation learning, and classical optimization—to tackle large-scale discrete and graph-structured decision-making problems under complex constraints.</span>
  </a>
  <a class="home-direction-card" href="{{ '/research/structured-multimodal-intelligence/' | relative_url }}">
    <span class="home-direction-name">Structured and Multimodal Intelligence</span>
    <span class="home-direction-text">We integrate explicit temporal, procedural, and relational structure with human feedback to build reliable, interpretable models for procedural video understanding and vision-language reasoning.</span>
  </a>
  <a class="home-direction-card" href="{{ '/research/ai-for-scientific-discovery/' | relative_url }}">
    <span class="home-direction-name">AI for Scientific Discovery</span>
    <span class="home-direction-text">We develop machine learning methods that incorporate domain knowledge, biological interactions, and scientific constraints into structured generative models, with an emphasis on computational biology and single-cell genomics.</span>
  </a>
</div>

---

## Joining the lab

We are always looking for **curious, rigorous, and collaborative** students who are excited about building the next generation of **structured, explainable, and reliable AI systems**.

- **[Ph.D. students](/hiring/)**: Opportunities to work on core problems in neuro-symbolic reasoning, probabilistic inference, neural combinatorial optimization, and structured deep learning.
- **[Undergraduate students](/hiring/undergraduate-ms-research)**: Opportunities to join active projects, learn how to conduct research, and build toward increasingly independent work through options such as {{ site.data.recruiting.research_credit_undergrad_courses | join: " and " }}.
- **[M.S. students](/hiring/undergraduate-ms-research)**: Opportunities for deeper research through faculty-mentored projects or the {{ site.data.recruiting.research_credit_ms_courses | join: "/" }} thesis pathway, subject to advisor availability.

If you are interested in joining the ARIA Research Lab, please review the <a href="/hiring/">student research opportunities</a> and follow the application instructions there. Briefly describe your background, relevant coursework or projects, and which of the lab’s research directions you are most excited about.

---

## Selected projects & highlights

<div class="home-highlight-grid" markdown="1">

<div class="home-highlight-card" markdown="1">

<p class="home-highlight-title">Real-Time Neural Inference Engine — NeuPI</p>

An open-source PyTorch library for self-supervised neural probabilistic inference, combining single-pass neural approximators and test-time optimization to accelerate inference from minutes to microseconds.

**Publications:** [ITSELF (NeurIPS 2024)](https://proceedings.neurips.cc/paper_files/paper/2024/file/3ae2d3297891cad0c56dd12d60ff7dde-Paper-Conference.pdf) <span class="award-badge"><i class="fa-solid fa-star award-icon" aria-hidden="true"></i> Spotlight (Top 2%)</span> <a href="https://shivvrat.github.io/certificates/tpm_certificate.jpg" target="_blank" rel="noopener noreferrer" class="award-badge"><i class="fa-solid fa-trophy award-icon" aria-hidden="true"></i> Best Paper Award (UAI TPM 2024)</a>, [SSMP (AAAI 2024)](https://ojs.aaai.org/index.php/AAAI/article/view/28966) <span class="award-badge"><i class="fa-solid fa-bullhorn award-icon" aria-hidden="true"></i> Oral (Top 3%)</span>, [SS-CMPE (AISTATS 2024)](https://proceedings.mlr.press/v238/arya24b.html), [SINE (AISTATS 2025)](https://proceedings.mlr.press/v258/arya25a.html)

<span class="project-resource-links"><a href="/projects/neupi/" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project</a><a href="https://github.com/Shivvrat/NeuPI" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a><a href="https://neupi.readthedocs.io/en/latest/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-book" aria-hidden="true"></i> Documentation</a></span>

</div>

<div class="home-highlight-card" markdown="1">

<p class="home-highlight-title">Amortized Neural Sampling for MPE Inference</p>

A neural sampler, trained without labeled solutions on power distributions, for repeated most-probable-explanation queries on a fixed probabilistic model. Across nine models, one sample per query achieves higher mean solution quality than the evaluated neural MPE baselines; with query-specific refinement, it outperforms the evaluated branch-and-bound solvers on six benchmark models under matched time budgets.

**Publication:** [Learning to Sample from Power Distributions (ICLR 2027)](https://openreview.net/forum?id=atUcqgANfG)

<span class="project-resource-links"><a href="/projects/power-sampling/" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project</a></span>

</div>

<div class="home-highlight-card" markdown="1">

<p class="home-highlight-title">Neural-Augmented Classical Solvers</p>

Integrating learned heuristics, valid-by-construction dual bounds, and search policies into classical probabilistic inference algorithms to accelerate convergence and reduce search complexity.

**Publications:** [Learning to Bound / L2B (AAAI 2027)](https://arxiv.org/abs/2610.39305), [Neural Dual Bounds (NeurIPS 2026)](https://openreview.net/forum?id=fdwZvjybdN) <span class="award-badge"><i class="fa-solid fa-star award-icon" aria-hidden="true"></i> Spotlight (Top 1%)</span>, [Learning to Condition / L2C (NeurIPS 2025)](https://proceedings.neurips.cc/paper_files/paper/2025/file/af80ce1011eb35fe1023c320158c2ad9-Paper-Conference.pdf)

<span class="project-resource-links"><a href="/projects/neural-dual-bounds/" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project (Neural Dual Bounds)</a><a href="/projects/l2c/" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project (L2C)</a><a href="https://github.com/brijml/L2C" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-brands fa-github" aria-hidden="true"></i> Code (L2C)</a></span>

**Ongoing work:** [BEACON (arXiv 2026)](https://arxiv.org/abs/2602.01475)

</div>

<div class="home-highlight-card" markdown="1">

<p class="home-highlight-title">Deep RL for Network Diffusion & Optimization</p>

Reinforcement learning policies that amortize combinatorial search over complex networks for influence and fixation maximization—achieving up to five orders of magnitude faster inference than simulation-based methods.

**Publications:** [RELINK (CIKM 2025)](https://dl.acm.org/doi/10.1145/3746252.3761006) <span class="award-badge"><i class="fa-solid fa-bullhorn award-icon" aria-hidden="true"></i> Oral</span>, [LEAP (CIKM 2026)](https://doi.org/10.1145/3799682.3840796)

</div>

<div class="home-highlight-card" markdown="1">

<p class="home-highlight-title">Procedural Activity Understanding & Task Guidance — CaptainCook4D</p>

A 94.5-hour egocentric 4D dataset and benchmark for procedural activity understanding, error recognition, and procedure learning, complementing our work on explainable activity recognition, AR task guidance, and vision-language models.

**Publications:** [CaptainCook4D (NeurIPS 2024 Datasets & Benchmarks)](https://doi.org/10.52202/079017-4307), [Predictive Task Guidance (IEEE VR Workshops 2024)](https://doi.org/10.1109/VRW62533.2024.00283), [Explainable Activity Recognition (ACM TiiS 2023)](https://doi.org/10.1145/3626961), [Human-in-the-Loop Feedback (ACM TiiS 2026)](https://doi.org/10.1145/3816700)

<span class="project-resource-links"><a href="/projects/CaptainCook4D/" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project Page</a><a href="https://captaincook4d.github.io/captain-cook/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Dataset Site</a><a href="https://github.com/CaptainCook4D/" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a></span>

</div>

<div class="home-highlight-card" markdown="1">

<p class="home-highlight-title">Communication-Aware Single-Cell Genomics</p>

A knowledge-guided variational autoencoder (CoLa-VAE) incorporating cell-cell communication networks to improve single-cell gene expression denoising, communication analysis, and spatial transcriptomic deconvolution.

**Preprint:** [CoLa-VAE (bioRxiv 2026)](https://doi.org/10.64898/2026.03.28.715052)

<span class="project-resource-links"><a href="/projects/cola-vae/" class="project-resource-btn"><i class="fa-solid fa-globe" aria-hidden="true"></i> Project</a><a href="https://github.com/Yeqing95/CoLa-VAE" target="_blank" rel="noopener noreferrer" class="project-resource-btn"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a></span>

</div>

</div>
