# Starting MLOps

One model in production, with monitoring, a promotion check on segments, a staged release and a model to fall back to.

This page as Markdown: https://process-bible.koeda.me/start/mlops.md

This kit starts [MLOps](../processes/mlops.md) around one model. The order follows the adoption steps on that page, where the sources are cited.

## Before you start

- A model that serves users, or is about to. Google's guide says models often break in the real world as data changes.
- A model that changes. The guide says a manual process may be enough where models seldom change or get retrained.

**Our reading:** you also need these three.

- A way to learn later what the right answer was, or a stand-in measure that someone has agreed to.
- One named person who reads the monitoring and may roll a model back.
- The data, code and settings that produced the current model. If nobody can find them, recovering them is the first job.

## Smallest version

**Our reading:** below this, a team is still handing models over by hand and hoping.

- One quality measure watched in production.
- A record of how each model was trained.
- A comparison with the current model, overall and on segments, before a new one serves users.
- A staged release, and the previous model kept ready.

## First day

**Our reading:** this order gives you a baseline and a way back before anything is automated.

1. Fill in a [run record](mlops.md#file-run-recordmd) for the model in production. Write "unknown" where nobody knows.
2. Choose one quality measure and up to five segments where a drop would hurt.
3. Fill in the [monitoring sheet](mlops.md#file-monitoringmd) with today's values as the baseline.
4. Write the current model's values to `current.csv`, in the format that [promotion-check.py](mlops/promotion-check.py) describes at its top.
5. Copy it to `candidate.csv` and run the check. Then lower one value and confirm that it fails.
6. In the [release sheet](mlops.md#file-releasemd), name the model you would fall back to, and try loading it.

## First two weeks

**Our reading:** take these in order, and finish each before the next. Two weeks may not reach the last one.

1. Look at the production measure on the days the sheet says. Act on an alert, or change its threshold.
2. Turn training into a script or pipeline that validates the data, trains, validates the model and writes the run record.
3. Run the promotion check on every new model, and stop the release when it fails.
4. Release the next model to a small share of traffic first, following the release sheet.
5. When the pipeline itself changes often, add automated tests and deployment for it.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Run record](mlops.md#file-run-recordmd): data, code, settings and results of one training run.
- [Monitoring sheet](mlops.md#file-monitoringmd): the measure, segments, thresholds and who acts.
- [promotion-check.py](mlops/promotion-check.py): compares a candidate with the current model, segment by segment. It needs Python 3 and no packages.
- [Release sheet](mlops.md#file-releasemd): the checks, the stages and the way back.

## Signs it is working, signs it is not

**Our reading:** check these after the second release.

| Working | Not working |
|---|---|
| A drop in quality is seen before a user reports it | Users are the monitoring |
| Each alert leads to an action or a changed threshold | Alerts are muted |
| Anyone can say which data produced the live model | The record stops at a file name |
| Rolling back takes one known step | The old model cannot be loaded |
| A candidate has been rejected, or the threshold has been questioned | The check always passes and nobody reads it |

In an interview study, engineers reported that false alarms led to fatigue and silenced alerts, and several complained that staged validation took long. Watch both.

## What to add next

**Our reading:** add one when you feel its absence.

- **Retraining is a chore:** trigger the pipeline on a schedule or on new data, keeping the promotion check as the gate.
- **Features differ between training and serving:** compute them with the same code in both places.
- **Fallback versions pile up:** delete those you would never return to, and fix the alerts that made you keep them.

## Hand it to your agent

Copy the four templates into `mlops/` in the repository that trains or serves the model. Then paste this to your coding agent.

```text
Set up MLOps working files for this repository. The templates are in mlops/:
run-record.md, monitoring.md, release.md and promotion-check.py. Do not rewrite
the script. If a template is missing, say so and stop.

1. Read the README, the training code, the serving code, the CI configuration
   and any evaluation scripts.
2. Write mlops/runs/current.md from run-record.md for the model in use. Fill only
   what the repository shows, with the file each fact came from. Write "unknown"
   for the rest.
3. In monitoring.md, propose a quality measure and segments from the evaluation
   code, marked "proposed". Leave baselines, thresholds and names as TODO.
4. In release.md, write the real commands to train, evaluate, deploy and roll
   back where they exist. Where one does not exist, write "none yet".
5. If the evaluation code can produce a value per segment, add a small script
   mlops/export-metrics that writes the CSV format described at the top of
   promotion-check.py. If it cannot, say what is missing and write no script.
6. Do not train, deploy or call any remote service. Do not invent numbers. Do
   not ask me questions. End with a list of what a person has to decide or set up.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: monitoring.md

```markdown
# Monitoring sheet

- Model:
- Quality measure in production:
- How the right answer is learned, and how late it arrives:
- Who reads this, and on which days:
- Who may roll the model back:

| What is watched | Segment | Baseline | Alert when | First action |
|---|---|---|---|---|
| Quality measure | all | | | |
| Share of missing or out-of-range input values | all | | | Check the data source |
| Distribution of predictions | all | | | Compare with recent inputs |

## Alerts that fired

| Date | Alert | Real problem? | What we changed |
|---|---|---|---|
```

### File: release.md

```markdown
# Release sheet

## Before any traffic

- [ ] The training data passed its checks.
- [ ] A run record exists.
- [ ] promotion-check.py passed against the current model.
- [ ] The serving code computes the input features the same way as training.

## Stages

Move on only when the monitoring sheet shows no alert for the whole stage.

| Stage | Share of traffic | How long | Who decides to continue |
|---|---|---|---|
| Canary | | | |
| All | 100% | | |

## Way back

- Previous model version:
- Command or screen that restores it:
- Last date someone tried it:

## Commands

- Train:
- Evaluate:
- Deploy:
- Roll back:
```

### File: run-record.md

```markdown
# Run record

One file for each training run whose model could serve users.

- Model version:
- Date:
- Trained by (person or pipeline run):
- Code version (commit):
- Data: where it is, which snapshot, how many rows, which dates it covers
- Data checks run, and their result:
- Parameters and random seed:
- Command that reproduces the run:

## Results

| Segment | Measure | Current model | This model |
|---|---|---|---|
| all | | | |

## Decision

- Promoted, rejected or kept for later:
- By whom, and why:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
