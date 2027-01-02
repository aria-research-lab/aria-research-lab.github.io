---
layout: research_direction
direction: structured-multimodal-intelligence
permalink: /research/structured-multimodal-intelligence/
title: Structured and Multimodal Intelligence
description: How the ARIA Research Lab studies procedural video understanding, explainable activity recognition, task guidance, and human feedback for vision-language models, with papers, milestones, and interactives.
keywords: video understanding, procedural activities, error recognition, CaptainCook4D, vision-language models, human-in-the-loop feedback, explainable AI, augmented reality, ARIA Research Lab, NJIT
---

{% include projects/pub_index.liquid %}

We combine high-dimensional perceptual and multimodal representations with explicit structure. We study how temporal dependencies, task structure, relational representations, and human feedback can improve the reliability, interpretability, and adaptability of models across visual, linguistic, and multimodal domains.

{% include research/lead.liquid %}

## Structured Video Understanding and Activity Reasoning

_How can models track procedures, recognize errors, and explain their predictions?_

Rather than treating videos as collections of isolated frames or short clips, we study representations that capture multi-step workflows, dependencies among actions, deviations from expected procedures, and the context needed for explanation and prediction.

### Procedural structure and errors

**Challenge.** The length and complexity of procedures make errors likely. Recognizing them takes an accurate interpretation of visual information and reasoning about the structure of the activity.

**Approach.** We recorded people who follow recipes correctly and people who deviate from them and make errors, and annotated their steps and actions.

**Established.** A public dataset with benchmarks for error recognition, multi-step localization, and procedure learning.

{% include research/papers.liquid keys="2024captaincookdnips" %}

{% include research/demo.liquid id="captaincook4d" %}

### Explainable activity recognition

**Challenge.** Deep networks can recognize activities accurately, but their predictions are hard to interpret and explain. That makes their use problematic in high-stakes decisions.

**Approach.** We feed the output of a deep model into a tractable probabilistic model and perform joint inference over the combined model.

**Established.** Activity recognition that answers explanation queries in polynomial time.

{% include research/papers.liquid keys="Explainable_AI_TiiS" %}

[Deep dependency networks](/research/neurosymbolic-inference/#optimization-based-structured-inference) address a related task, multi-label activity classification, with the same two video datasets and others. The method is part of neuro-symbolic inference.

{% include research/papers.liquid keys="pmlr-v238-arya24a" %}

### Predictive task guidance

**Challenge.** Guiding a person through a real-world procedure requires knowing which task and step they are on and whether something went wrong.

**Approach.** We combine the cameras of an augmented-reality headset with a predictive model that is updated in real time.

**Established.** A system that updates its instructions and cues as the user completes the task.

{% include research/papers.liquid keys="Rheault_VR2024" %}

## Human-Guided Vision-Language and Multimodal AI

_Which kind of human feedback improves a model most for the effort it takes?_

**Challenge.** Some complex input methods, such as free text, take more time, and more effort does not always lead to better feedback.

**Approach.** We study forms of human guidance, from detailed natural-language feedback to lightweight corrective signals, and compare the human effort they take with their effect on model accuracy.

**Established.** A measured tradeoff between annotation effort and model accuracy for four input methods.

{% include research/figure.liquid src="/assets/img/research/tiis-facole.webp" width=1400 height=502 alt="A video of a person tying shoelaces next to a table of four input methods: yes/no, error selection, error correction, and free text, each with an example response to the statement that the person is cleaning his shoes." caption="Four ways to review and correct a model's statement about a video." %}

{% include research/papers.liquid keys="TiiS_FACOLE_HITL" %}

{% include research/demo.liquid id="vlm-feedback" %}
