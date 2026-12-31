# Start chaos experiments

Choose one health measure, write one hypothesis and run one small manual experiment that you can stop.

This page as Markdown: https://process-bible.koeda.me/start/chaos-engineering.md

This kit starts [chaos engineering](../processes/chaos-engineering.md) on one service. That page has the sources and the reasons.

## Before you start

The need for a measurable output comes from the Netflix authors. The rest of this list is our reading.

- A measurable output that shows normal behavior. Netflix uses stream starts per second. Without one, stop here and build it.
- Real or realistic traffic, a way to stop the failure within seconds, and someone who answers if it goes wrong.
- Permission from the service's owner. If you already know the service will fail, fix that before you experiment.

## Smallest version

The Principles of Chaos Engineering give four steps: define a steady state, hypothesize that it holds in a control and an experimental group, introduce a real-world event, and try to disprove the hypothesis.

## First day

**Our reading:** this day ends with a written experiment, not yet with a failure in production.

1. Choose the measure and look at a week of it to learn its normal range.
2. List events that could happen, and rank them by likely impact or frequency, as the Principles advise.
3. Choose one with a small effect, such as a slow or failing call to a service that is not critical.
4. Write [the experiment](chaos-engineering.md#file-experimentmd), including the value of the measure that stops it.
5. Try the injection and the stop in a test environment.

## First two weeks

**Our reading:** work through these in order.

1. Ask the owner and on-call engineer to read the experiment.
2. Run it by hand, in working hours, on the smallest share of traffic you can separate.
3. Compare the two groups and record the result in [the experiment log](chaos-engineering/experiment-log.csv).
4. Fix what it found, and run the same experiment again.
5. Widen the share only after it passes.

The Netflix authors automate experiments so they run again as the system changes. **Our reading:** automate once one has been useful by hand.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Experiment](chaos-engineering.md#file-experimentmd): measure, hypothesis, groups, injection and stop rule.
- [Experiment log](chaos-engineering/experiment-log.csv): one row per run.

## Signs it is working, signs it is not

**Our reading:** check these after the third experiment.

| Working | Not working |
|---|---|
| A result changed code, a setting or a runbook | Findings are listed and left |
| The stop rule is written before the run | People argue during the run about whether to stop |
| Owners propose experiments on their own services | One person injects failures into other teams' services |
| The measure settles questions | People judge the result from a feeling |

## What to add next

**Our reading:** add one when manual runs become routine.

- Schedule the experiments that passed, so a regression shows up.
- Try larger events, such as losing a zone or a region, after smaller ones pass.
- Rehearse the human response in [drills and game days](disaster-recovery-testing-and-game-days.md).

## Hand it to your agent

Save the two templates into `docs/chaos/` in your repository, then paste this to your coding agent.

```text
Prepare a first chaos experiment for this repository. The templates are in
docs/chaos/: experiment.md and experiment-log.csv. If one is missing, create it:
steady-state measure, hypothesis, control and experimental groups, the injected
event, the share of traffic and a stop rule; one log row per run.

1. Read the code, deployment and monitoring files.
2. Create docs/chaos/candidates.md: the calls to other services, databases and
   queues, each with its file, its timeout, retry and fallback settings, and
   "none" where a setting is missing.
3. Fill one copy of experiment.md as docs/chaos/experiment-001.md for the
   candidate with the smallest likely effect. Name only measures that exist in
   the repository. If there is none, say that one has to be built first. Leave
   thresholds, share of traffic, names and date as TODO.
4. Do not add fault injection code, change configuration or run anything.
5. Do not ask me questions. End with a list of what a person has to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: experiment.md

```markdown
# Experiment: TODO number and name

- Owner of the service:
- Run by:
- On call during the run:

## Steady state

Measure, where it is shown, and its normal range:

## Hypothesis

When TODO happens, the measure stays within TODO of the control group.

## Event

What we inject, and how:

## Groups

- Control:
- Experimental:
- Share of traffic:

## Stop rule

We stop at once if TODO. How we stop, and when that was last tried:

## Result

- Held / disproved:
- What we saw:
- Actions (owner):
- Run again on:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
