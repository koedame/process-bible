# MLOps

`mlops` · practice · Delivery and operations · also called Machine learning operations

Developing and operating machine learning models as one job, with automated checks, staged release, monitoring and retraining.

* This page as Markdown: https://process-bible.koeda.me/processes/mlops.md
* Origin: Practitioners (no single author established), 2014
* Starter kit: [Starting MLOps](../kits/mlops.md)
* With AI (no-change-reported): Google's guide says it applies primarily to predictive AI systems, and no source we read for this page reports how generative AI changes the practice.[^gc-mlops]

## Words used here

| Word | What it means here |
|---|---|
| Pipeline | An automated chain of steps, here one that takes data through checks and training to a validated model.[^gc-mlops] |
| Validation | Two checks: of the data before training, and of the new model before promotion.[^gc-mlops] |
| Continuous training | Retraining the model on new data automatically, which the guide adds to continuous integration and delivery.[^gc-mlops] |
| Serving | **Our reading:** running the trained model so that it answers requests. |
| Drift | **Our reading:** a gradual move of production data or behavior away from what the model learned, so that quality falls. |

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

## How to adopt it

1. Monitor the quality of the model that is already in production.[^gc-mlops]
2. Automate the training pipeline, with data and model validation steps and recorded metadata.[^gc-mlops]
3. Compare each new model with the current one, overall and on segments.[^gc-mlops]
4. Roll out in stages and keep a fallback model.[^shankar-2022]
5. Add automated testing and deployment of the pipeline itself when changes to it become frequent.[^gc-mlops]

## How it goes wrong

- **Training-serving skew.** Features differ between training and serving, which can arise where one group trains and another deploys.[^gc-mlops]
- **No monitoring.** In the manual process, predictions are not tracked, so drift goes unnoticed.[^gc-mlops]
- **Alert flood.** Too many false alarms get silenced.[^shankar-2022]
- **Versions nobody can follow.** Frequent false alarms can force a team to keep many fallback versions, which are hard to track.[^shankar-2022]

## Problems it addresses

* `models-unmanaged`: Performance is monitored in production and a training pipeline retrains the model on new data. (a study or report)[^gc-mlops]
* `ai-output-by-gut`: A new model is compared with the current one on test data before promotion, including on segments of the data. (a study or report)[^gc-mlops]

## Problems it is named as not solving

* `building-unwanted-things`: **Our reading:** A well-run pipeline can keep a model healthy that nobody needs.

## The rows the chooser weighs

* Fits `work-type=ongoing-product`: Google's guide says models often break in the real world as data changes, so they need monitoring and fresh training. (a study or report)[^gc-mlops]
* Strains `team-count=one`: **Our reading:** The work needs many skills, and a study reports that highly skilled people for them are scarce.
* Strains `work-type=fixed-scope-contract`: **Our reading:** Monitoring and retraining continue after delivery, which a contract that ends at handover does not pay for.

## Relations

* this derived-from [DevOps](devops.md): Google's guide describes MLOps as applying DevOps principles to machine learning systems.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^gc-mlops]: Google Cloud (2026). [MLOps: Continuous delivery and automation pipelines in machine learning](https://docs.cloud.google.com/architecture/mlops-continuous-delivery-and-automation-pipelines-in-machine-learning). Primary source, accessed 2026-12-27.

[^kreuzberger-2022]: Dominik Kreuzberger, Niklas Kühl, Sebastian Hirschl (2022). [Machine Learning Operations (MLOps): Overview, Definition, and Architecture](https://arxiv.org/abs/2205.02302). Field study or report, accessed 2026-12-27.

[^shankar-2022]: Shreya Shankar, Rolando Garcia, Joseph M. Hellerstein, Aditya G. Parameswaran (2022). [Operationalizing Machine Learning: An Interview Study](https://arxiv.org/abs/2209.09125). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
