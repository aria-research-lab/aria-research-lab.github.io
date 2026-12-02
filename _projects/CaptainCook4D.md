---
layout: project
project_id: captaincook4d
title: CaptainCook4D
subtitle: A Dataset for Understanding Errors in Procedural Activities
seo: { title: "CaptainCook4D: A Dataset for Understanding Errors in Procedural Activities" }
description: Egocentric 4D dataset of people following recipes correctly and with errors. 384 recordings (94.5 hours) with step annotations, fine-grained action annotations for 20% of the data, and baseline code.
img: assets/img/projects/captaincook4d/error-categories.jpg
img_alt: Egocentric cooking frames comparing normal steps with technique, measurement, preparation, and order errors
show_figure: false
importance: 2
featured: 2
research_areas: [Structured and Multimodal Intelligence]
artifact_types: [dataset, benchmark]
tasks: [procedural-error-recognition, step-localization]
publications: [2024captaincookdnips, peddi2023detectivehat]
search_terms:
  [
    Python,
    egocentric video,
    first-person,
    cooking,
    recipes,
    task graphs,
    HoloLens,
    GoPro,
    error detection,
    procedure learning,
    video understanding,
    multimodal,
  ]
license: Apache-2.0
links:
  - { kind: dataset, url: "https://github.com/CaptainCook4D/downloader", label: Dataset downloader }
  - { kind: website, url: "https://captaincook4d.github.io/captain-cook/", label: Project website }
  - { kind: benchmark, url: "https://github.com/CaptainCook4D/error_recognition", label: Supervised error recognition code }
  - { kind: code, url: "https://github.com/CaptainCook4D", label: All repositories }
  - { kind: docs, url: "https://github.com/CaptainCook4D/annotations", label: Annotations and splits, detail_only: true }
  - { kind: demo, url: "/research/#captaincook-details-wrapper", label: Error taxonomy explorer }
  - { kind: benchmark, url: "https://github.com/CaptainCook4D/zero_shot_error_recognition", label: Zero-shot error recognition code }
  - { kind: code, url: "https://github.com/CaptainCook4D/feature_extractors", label: Feature extractors }
---

## Quick Start

```bash
git clone https://github.com/CaptainCook4D/downloader.git
cd downloader
pip install -r requirements.txt
python download_gopro_data.py --data2d
```

This downloads the GoPro videos at 360p. Add `--resolution4K` to download the 4K videos as well. The downloader README covers the HoloLens video, depth, pose, and IMU streams. Roughly 60 of the 384 recordings have GoPro video only, and about 40 more lack the spatial and IMU streams. Labels, data splits, and task graphs are in the [annotations repository](https://github.com/CaptainCook4D/annotations).

---

## Updates

- **Dec 22nd 2024**: Released all the checkpoints for error recognition models.
- **Oct 31st 2024**: Released final code for baselines and the features used for training the models.
- **Oct 30th 2024**: Released updated final code for baselines on (a) **Error Recognition** (Supervised, Zero-Shot) and (b) **Multi-Step Localization**.
- **Sep 26th 2024**: Paper accepted to the NeurIPS 2024 Datasets and Benchmarks Track with scores: 8, 8, 7.
- **Aug 2024**: Released extracted features for the dataset using video recognition models.
- **July 2024**: Released baseline code for (a) **Error Recognition**, (b) **Multi-Step Localization**.
- **Dec 2023**: Released dataset v1.0.

---

<div align="center">
  <h2>Overview</h2>
</div>

<div align="center" class="my-3">
  <img
    src="https://raw.githubusercontent.com/CaptainCook4D/captain-cook/main/static/images/TitleImage.svg"
    alt="Overview"
    style="max-width: 100%; width: 100%; height: auto;"
  >
</div>

---

<div align="center">
  <h2>Abstract</h2>
</div>

Following step-by-step procedures is an essential component of various activities carried out by individuals in their daily lives.
These procedures serve as a guiding framework that helps to achieve goals efficiently, whether it is assembling furniture or preparing a recipe.
However, the complexity and duration of procedural activities inherently increase the likelihood of making errors.

Understanding such procedural activities from a sequence of frames is a challenging task that demands an accurate interpretation of visual information and the ability to reason about the structure of the activity.
To this end, we collect a new egocentric 4D dataset CaptainCook4D comprising 384 recordings (94.5 hours) of people performing recipes in real kitchen environments.
This dataset consists of two distinct types of activities: one in which participants adhere to the provided recipe instructions and another in which they deviate and induce errors.

We provide 5.3K step annotations and 10K fine-grained action annotations and benchmark the dataset for the following tasks: error recognition, multi-step localization and procedure learning.

---

<div align="center">
  <h2>Normal &amp; Error Steps</h2>
</div>

<div align="center" class="my-3">
  <video controls playsinline style="max-width: 100%; width: 100%; height: auto;">
    <source src="https://github.com/user-attachments/assets/d366002a-1832-48f7-8bc4-2a7774d4d4ef" type="video/mp4">
    Your browser does not support the video tag.
  </video>
</div>

<p class="subtitle has-text-centered">
  <span class="recipe">Technique Error:</span>
  <span class="recipe_description">
    In the recipe <span class="recipe"><b>butter corn cup</b></span>,
    the first two video snippets exhibit the outcome of correctly following the instruction
    <span class="recipe"><b><u>Mix the contents of the bowl well</u></b></span> without any spillage,
    whereas the subsequent three snippets display the result of inducing errors by spilling out corn from the bowl while mixing.
  </span>
</p>

<div align="center" class="my-3">
  <video controls playsinline style="max-width: 100%; width: 100%; height: auto;">
    <source src="https://github.com/user-attachments/assets/c65c4089-1421-4494-b1ba-cbe072a71fa6" type="video/mp4">
    Your browser does not support the video tag.
  </video>
</div>

<p class="subtitle has-text-centered">
  <span class="recipe">Measurement Error:</span>
  <span class="recipe_description">
    In the recipe <span class="recipe"><b>scrambled eggs</b></span>,
    the first two video snippets exhibit the outcome of correctly following the instruction
    <span class="recipe"><b><u>Peel 2 garlic cloves</u></b></span>,
    whereas the subsequent three snippets display the result when a different number of garlic cloves
    (4, 1, and 1 respectively) are peeled instead of the intended 2 cloves.
  </span>
</p>

<div align="center" class="my-3">
  <video controls playsinline style="max-width: 100%; width: 100%; height: auto;">
    <source src="https://github.com/user-attachments/assets/9a6b7470-5284-49fe-9616-0e3458ded6b4" type="video/mp4">
    Your browser does not support the video tag.
  </video>
</div>

<p class="subtitle has-text-centered">
  <span class="recipe">Order Error:</span>
  <span class="recipe_description">
    In the recipe <span class="recipe"><b>spicy tuna avocado wraps</b></span>,
    the first two video snippets exhibit the outcome of correctly following the instruction
    <span class="recipe"><b><u>Top lettuce leaves with tuna mixture</u></b></span>,
    whereas the subsequent three snippets display the result when an incorrect order is
    followed where avocado is added after topping the leaves with the mixture.
  </span>
</p>

<div align="center" class="my-3">
  <video controls playsinline style="max-width: 100%; width: 100%; height: auto;">
    <source src="https://github.com/user-attachments/assets/b5bdac1c-522b-4801-a864-55c28039a3c3" type="video/mp4">
    Your browser does not support the video tag.
  </video>
</div>

<p class="subtitle has-text-centered">
  <span class="recipe">Preparation Error:</span>
  <span class="recipe_description">
    In the recipe <span class="recipe"><b>mug cake</b></span>,
    the first two video snippets exhibit the outcome of correctly following the instruction
    <span class="recipe"><b><u>Whisk batter</u></b></span>, while the remaining snippets depict incorrect usage
    of utensils such as a spoon, tablespoon, and hand to perform the same task.
  </span>
</p>

<div align="center" class="my-3">
  <video controls playsinline style="max-width: 100%; width: 100%; height: auto;">
    <source src="https://github.com/user-attachments/assets/4e45a905-4ad5-4818-bc0e-0d76aa3ed740" type="video/mp4">
    Your browser does not support the video tag.
  </video>
</div>

<p class="subtitle has-text-centered">
  <span class="recipe">Technique Error:</span>
  <span class="recipe_description">
    In the recipe <span class="recipe"><b>cucumber raita</b></span>,
    the first two video snippets exhibit the outcome of correctly following the instruction
    <span class="recipe"><b><u>Chop or grate the cucumber</u></b></span>, while the next three frames
    on the right show the results when the cucumber is cut improperly, sliced vertically,
    or sliced horizontally.
  </span>
</p>

---

<div align="center">
  <h2>4D Snippets</h2>
</div>

<div align="center" class="my-3">
  <video controls playsinline style="max-width: 100%; width: 100%; height: auto;">
    <source src="https://github.com/Error-Dataset/Error-Dataset/assets/130110495/d7a0f0d8-8ed2-4d37-ba0b-8b93a595a9c0" type="video/mp4">
    Your browser does not support the video tag.
  </video>
</div>

---

<div align="center">
  <h2>Task Graphs</h2>
</div>

The task graphs for the 24 recipes are in the [annotations repository](https://github.com/CaptainCook4D/annotations).

<div align="center" class="my-3">
  <video controls playsinline style="max-width: 100%; width: 100%; height: auto;">
    <source src="https://github.com/user-attachments/assets/f32e37c6-adb9-4bd8-952b-7effa3de4b01" type="video/mp4">
    Your browser does not support the video tag.
  </video>
</div>

---

<div align="center">
  <h2>Annotation Overview</h2>
</div>

<div align="center" class="my-3">
  <img
    src="https://raw.githubusercontent.com/CaptainCook4D/captain-cook/main/static/images/RecipeTimeline.svg"
    alt="Annotation Overview"
    style="max-width: 100%; width: 100%; height: auto;"
  >
</div>

---

<div align="center">
  <h2>Data Collection and Annotation Illustration</h2>
</div>

<div align="center" class="my-3">
  <video controls playsinline style="max-width: 100%; width: 100%; height: auto;">
    <source src="https://github.com/user-attachments/assets/87cae353-536b-48ad-942e-5eeb7c725089" type="video/mp4">
    Your browser does not support the video tag.
  </video>
</div>

---

<div align="center">
  <h2>Error Categories</h2>
</div>

<div align="center" class="my-3">
  <img
    src="https://raw.githubusercontent.com/CaptainCook4D/captain-cook/main/static/images/ErrorCategories.svg"
    alt="Error Categories"
    style="max-width: 100%; width: 100%; height: auto;"
  >
</div>

---

<div align="center">
  <h2>Baselines</h2>
</div>

<div align="center">
  <h3>Supervised Error Recognition</h3>
</div>

<div align="center" class="my-3">
  <img
    src="https://raw.githubusercontent.com/CaptainCook4D/captain-cook/main/static/images/ErrorRecognitionBaseline.svg"
    alt="Supervised Error Recognition"
    style="max-width: 100%; width: 100%; height: auto;"
  >
</div>

<div align="center">
  <h3>Zero-Shot Error Recognition</h3>
</div>

<div align="center" class="my-3">
  <img
    src="https://raw.githubusercontent.com/CaptainCook4D/captain-cook/main/static/images/ZeroShotErrorRecognition.svg"
    alt="Zero Shot Error Recognition"
    style="max-width: 100%; width: 100%; height: auto;"
  >
</div>

<div align="center">
  <h3>Multi-Step Localization</h3>
</div>

<div align="center" class="my-3">
  <img
    src="https://raw.githubusercontent.com/CaptainCook4D/captain-cook/main/static/images/MultiStepLocalizationQualitativeResults.svg"
    alt="Multi Step Localization"
    style="max-width: 100%; width: 100%; height: auto;"
  >
</div>

---

<div>
  <h2>Data Collection System</h2>
</div>

- [Data Collection System](https://github.com/CaptainCook4D/datacollection)

---

<div>
  <h2>Download Data</h2>
</div>

- [Downloader](https://github.com/CaptainCook4D/downloader)

---

<div>
  <h2>Annotations</h2>
</div>

- [Data Statistics &amp; Train/Validation/Test Splits](https://github.com/CaptainCook4D/annotations)

---

<div>
  <h2>Features</h2>
</div>

- [Feature Extraction](https://github.com/CaptainCook4D/feature_extractors)

---

<div>
  <h2>Baseline Code</h2>
</div>

- [Supervised Error Recognition](https://github.com/CaptainCook4D/error_recognition)
- [Zero Shot Error Recognition](https://github.com/CaptainCook4D/zero_shot_error_recognition)
- [Multi Step Localization](https://github.com/CaptainCook4D/multi_step_localization) (its README says the code is under development)

---

<div>
  <h2>Works that used CaptainCook4D</h2>
</div>

**Feb 2025:** [Task Graph Maximum Likelihood Estimation for Procedural Activity Understanding in Egocentric Videos](https://arxiv.org/abs/2502.17753)  
**Oct 2024:** [ProMQA: Question Answering Dataset for Multimodal Procedural Activity Understanding](https://arxiv.org/abs/2410.22211)  
**Jun 2024:** [Differentiable Task Graph Learning](https://arxiv.org/abs/2406.01486)

---

<div>
  <h2>License &amp; Consent</h2>
</div>

- Our dataset is licensed under the Apache License 2.0: [License](https://www.apache.org/licenses/LICENSE-2.0).
- Our data collection protocol was approved by the Institutional Review Board (IRB) at the University of Florida: [IRB Approval](https://utdallas.box.com/s/mplxyvsowyay1lr048bur9habarjgkt9).
- All participants provided written consent for the data collection: [Consent](https://utdallas.box.com/s/2qkvsgrn8gfs66o8ha8hnee011t03yl2).

---

## Pre-rebuttal NeurIPS Scores

<div align="center" class="my-3">
  <img
    src="https://github.com/user-attachments/assets/2131cf50-07cf-4d7d-b451-4beb6576fc22"
    alt="Pre-rebuttal NeurIPS scores"
    style="max-width: 100%; width: 100%; height: auto;"
  >
</div>
