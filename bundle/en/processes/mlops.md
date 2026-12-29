---
type: Process
title: MLOps
description: Developing and operating machine learning models as one job, with automated checks, staged release, monitoring and retraining.
x-pb-id: mlops
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-aliases:
  - Machine learning operations
x-pb-origin:
  by:
    - Practitioners (no single author established)
  year: 2014
  source: sculley-2014
x-pb-relations:
  - to: devops
    type: derived-from
    note: Google's guide describes MLOps as applying DevOps principles to machine learning systems.
x-pb-solves:
  - problem: models-unmanaged
    how: Performance is monitored in production and a training pipeline retrains the model on new data.
    evidence: field
    source: gc-mlops
  - problem: ai-output-by-gut
    how: A new model is compared with the current one on test data before promotion, including on segments of the data.
    evidence: field
    source: gc-mlops
x-pb-does-not-solve:
  - problem: building-unwanted-things
    how: A well-run pipeline can keep a model healthy that nobody needs.
    evidence: reading
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: Google's guide says models often break in the real world as data changes, so they need monitoring and fresh training.
    evidence: field
    source: gc-mlops
  - when: { team-count: one }
    effect: strains
    why: The work needs many skills, and a study reports that highly skilled people for them are scarce.
    evidence: reading
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: Monitoring and retraining continue after delivery, which a contract that ends at handover does not pay for.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: Google's guide says it applies primarily to predictive AI systems, and no source we read for this page reports how generative AI changes the practice.
  source: gc-mlops
x-pb-sources:
  - key: sculley-2014
    title: "Machine Learning: The High Interest Credit Card of Technical Debt (abstract)"
    author:
      - D. Sculley
      - Gary Holt
      - Daniel Golovin
      - Eugene Davydov
      - Todd Phillips
      - Dietmar Ebner
      - Vinay Chaudhary
      - Michael Young
    year: 2014
    url: https://research.google/pubs/machine-learning-the-high-interest-credit-card-of-technical-debt/
    kind: primary
    accessed: 2026-12-27
  - key: gc-mlops
    title: "MLOps: Continuous delivery and automation pipelines in machine learning"
    author: Google Cloud
    year: 2026
    url: https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning
    kind: primary
    accessed: 2026-12-27
  - key: kreuzberger-2022
    title: "Machine Learning Operations (MLOps): Overview, Definition, and Architecture"
    author:
      - Dominik Kreuzberger
      - Niklas Kühl
      - Sebastian Hirschl
    year: 2022
    url: https://arxiv.org/abs/2205.02302
    kind: field
    accessed: 2026-12-27
  - key: shankar-2022
    title: "Operationalizing Machine Learning: An Interview Study"
    author:
      - Shreya Shankar
      - Rolando Garcia
      - Joseph M. Hellerstein
      - Aditya G. Parameswaran
    year: 2022
    url: https://arxiv.org/abs/2209.09125
    kind: field
    accessed: 2026-12-27
x-pb-kit: mlops
x-pb-reviewed: 2026-12-27
---

MLOps is the practice of developing and operating machine learning systems as one job. It adds automated checks of data and models, staged release, monitoring and retraining to ordinary software delivery.

## At a glance

![A model is trained on checked data, passes a comparison with the current model, is released in stages and monitored, and when quality drops it is retrained](mlops.svg)

Google's guide describes MLOps as a culture and practice that aims to unify ML system development and operation, with automation and monitoring at all steps.[^gc-mlops] The figure shows its loop.

## Words used here

| Word | What it means here |
|---|---|
| Pipeline | An automated chain of steps, here one that takes data through checks and training to a validated model.[^gc-mlops] |
| Validation | Two checks: of the data before training, and of the new model before promotion.[^gc-mlops] |
| Continuous training | Retraining the model on new data automatically, which the guide adds to continuous integration and delivery.[^gc-mlops] |
| Serving | **Our reading:** running the trained model so that it answers requests. |
| Drift | **Our reading:** a gradual move of production data or behavior away from what the model learned, so that quality falls. |

## Where it comes from

In a 2014 workshop paper, Sculley and colleagues at Google argued that machine learning systems can easily incur large maintenance costs, a form of technical debt. We read only the abstract.[^sculley-2014] The abstract does not use the word "MLOps", and no source we opened names who coined it. The year on this page stands for that early statement of the problem.

Google's guide applies DevOps principles to ML systems and points to that paper.[^gc-mlops] A 2022 study combined a literature review, a tool review and eight expert interviews to define the term.[^kreuzberger-2022]

## What it solves

- It replaces manual hand-offs with a pipeline. At the guide's level 0, the manual process, data scientists pass a trained model to engineers by hand, and new versions ship only a couple of times a year.[^gc-mlops]
- It detects models going stale, because performance in production is monitored.[^gc-mlops]
- It retrains on new data automatically, with data validation before training and model validation before promotion.[^gc-mlops]
- It records versions, parameters and metrics of each run, which helps reproduce and compare results.[^gc-mlops]

## What it does not solve

- It does not remove alert noise by itself. Interviewees reported that false alarms led to fatigue and silenced alerts, which could miss real drops.[^shankar-2022]
- It does not write down what people know. Several interviewees described undocumented knowledge about experiments and pipelines.[^shankar-2022]
- **Our reading:** It keeps a model working and does not show that the model is the right thing to build.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Data changes and the model serves users | Fits | Models often break in deployment when data describing the environment changes.[^gc-mlops] |
| Several models or frequent new ideas | Fits | The guide calls for CI/CD when many pipelines are managed or new implementations must ship quickly.[^gc-mlops] |
| A model rarely changed | Strains | The guide says the manual "process might be sufficient when models are rarely changed or trained".[^gc-mlops] |
| Few specialists | Strains | The study reports a lack of highly skilled experts for the roles involved.[^kreuzberger-2022] |
| Model-driven team culture | Strains | The same study says a shift from model-driven work toward a product-oriented discipline is needed.[^kreuzberger-2022] |

## Strengths and weaknesses

### Strengths

- It uses one pipeline in development and production, so experiment and operation stay aligned.[^gc-mlops]
- A new model is tried online, in a canary or A/B test, before it serves online traffic.[^gc-mlops]
- Interviewees kept old or simple versions as fallbacks when a model is known to be broken.[^shankar-2022]

### Weaknesses

- The parts around the model code are large: data collection and checks, serving, monitoring and more.[^gc-mlops]
- Getting an idea through staged validation can take long, and several interviewees complained about it.[^shankar-2022]

## How it goes wrong

- **Training-serving skew.** Features differ between training and serving, which can arise where one group trains and another deploys.[^gc-mlops]
- **No monitoring.** In the manual process, predictions are not tracked, so drift goes unnoticed.[^gc-mlops]
- **Alert flood.** Too many false alarms get silenced.[^shankar-2022]
- **Versions nobody can follow.** Frequent false alarms can force a team to keep many fallback versions, which are hard to track.[^shankar-2022]

## How to adopt it

1. Monitor the quality of the model that is already in production.[^gc-mlops]
2. Automate the training pipeline, with data and model validation steps and recorded metadata.[^gc-mlops]
3. Compare each new model with the current one, overall and on segments.[^gc-mlops]
4. Roll out in stages and keep a fallback model.[^shankar-2022]
5. Add automated testing and deployment of the pipeline itself when changes to it become frequent.[^gc-mlops]

## How it relates

MLOps applies DevOps principles to ML systems. The guide adds continuous training to continuous integration and delivery.[^gc-mlops]

## What changes with AI

The practice concerns AI models themselves. Google's guide says it applies primarily to predictive AI systems.[^gc-mlops] **Our reading:** Systems built on large generative models raise the same questions about evaluation and monitoring, which these sources do not answer.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^sculley-2014]: D. Sculley, Gary Holt, Daniel Golovin, Eugene Davydov, Todd Phillips, Dietmar Ebner, Vinay Chaudhary, Michael Young (2014). [Machine Learning: The High Interest Credit Card of Technical Debt (abstract)](https://research.google/pubs/machine-learning-the-high-interest-credit-card-of-technical-debt/). Primary source, accessed 2026-12-27.

[^gc-mlops]: Google Cloud (2026). [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning). Primary source, accessed 2026-12-27.

[^kreuzberger-2022]: Dominik Kreuzberger, Niklas Kühl, Sebastian Hirschl (2022). [Machine Learning Operations (MLOps): Overview, Definition, and Architecture](https://arxiv.org/abs/2205.02302). Field study or report, accessed 2026-12-27.

[^shankar-2022]: Shreya Shankar, Rolando Garcia, Joseph M. Hellerstein, Aditya G. Parameswaran (2022). [Operationalizing Machine Learning: An Interview Study](https://arxiv.org/abs/2209.09125). Field study or report, accessed 2026-12-27.
