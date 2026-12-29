# Disciplined Agile

`disciplined-agile` · framework · Many teams together · also called Disciplined Agile Delivery, DAD, DA

A toolkit from Scott Ambler and Mark Lines that guides a team to choose its way of working by goals across the whole delivery life cycle.

* This page as Markdown: https://process-bible.koeda.me/processes/disciplined-agile.md
* Origin: Scott Ambler, Mark Lines, 2008
* Starter kit: [Start with Disciplined Agile](../kits/disciplined-agile.md)
* With AI (no-change-reported): The 2011 and 2014 papers read for this page do not discuss AI.[^dad-intro]

## Words used here

| Word | What it means here |
|---|---|
| Process goal | Something a team needs to achieve, for which the framework lists several options and their trade-offs.[^scaling] **Our reading:** it is not a business target or a Sprint Goal. |
| Inception | The first of the three phases, before the main building work.[^dad-intro] |
| Transition | The last phase, which leads to release.[^dad-intro] **Our reading:** it does not mean the organization's move to agile. |
| Milestone | A point where someone judges whether the project should go on.[^dad-intro] |
| Scaling factor | A condition, such as team size or compliance, that changes which options suit a team.[^scaling] **Our reading:** scaling here covers more than adding people. |

## What it solves

- **One process for every team.** Where Scrum names one technique, DAD names a goal and offers several, with advice on when each fits.[^scaling]
- **Methods that start at coding and stop at release.** It covers the start and the release as well as construction.[^dad-intro]
- **Scale that is more than headcount.** It names team size, geography, organization, compliance, domain and technical complexity as factors that change the choices.[^scaling]

## What it does not solve

- **Our reading:** it offers choices and cannot make them. A team needs someone who knows the options.
- **Our reading:** choice per team can leave an organization with many different ways of working.
- **Our reading:** milestones show whether to continue and do not by themselves improve the product.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Large programs of several teams | fits | A large team split into subteams may need a leadership team of leads, product owners and architecture owners.[^scaling] |
| Regulated or compliance-bound work | fits | Compliance is a named scaling factor that changes the choices.[^scaling] |
| Teams spread across sites | fits | It suggests boundary spanners and bringing people together at key points.[^scaling] |
| A small co-located team | strains | **Our reading:** the options cost more to read than the team needs. |

## Strengths and weaknesses

- Its authors say it describes what works and what does not for a practice.[^scaling]
- **Our reading:** there is a lot of it. 22 process goals with many options each is a lot to learn.[^scaling]
- **Our reading:** because it prescribes little, two teams that both claim it may have little in common.

One study that compared scaling approaches described it as a more comprehensive multi-phase model, but did not measure it separately.[^verwijs-2023] We read no field study of it on its own.

## How to adopt it

Step 3 takes its factors from the scaling paper, and step 6 follows what the authors intend for milestones. The rest is our reading of a first pass.

1. Start from the life cycle that fits, and name your phases and milestones.
2. Look at the goals for the current phase and pick the simplest option for each.
3. Note the scaling factors that apply to you: size, sites, organizations, compliance, complexity.[^scaling]
4. Change only the options those factors call for.
5. At each retrospective, revisit one goal and its choice.
6. At each milestone, decide explicitly whether to continue.[^dad-intro]

## How it goes wrong

- **Our reading:** the team adopts the labels only. The goals are listed in a wiki and nothing else changes.
- **Milestones become gates for approval papers.** The authors intend light milestones with an explicit look at viability.[^dad-intro] **Our reading:** adding documents at each one turns it into a stage-gate.
- **Our reading:** tailoring takes too long, and a team spends its first weeks choosing practices rather than building.

## Problems it addresses

* `one-size-process`: Teams choose practices for each process goal according to their situation. (the proposer's own material)[^dad-intro]

## Problems it is named as not solving

* `process-inconsistent`: **Our reading:** Letting each team choose its way of working can leave teams working differently.

## The rows the chooser weighs

* Fits `team-count=many`: The authors say a large team split into subteams may need a leadership team of leads, product owners and architecture owners. (the proposer's own material)[^scaling]
* Fits `audit=traceability-required`: Compliance is one of the scaling factors it tailors for. (the proposer's own material)[^scaling]
* Strains `team-count=one`: **Our reading:** A small co-located team may not need this many options.

## Relations

* this derived-from [Scrum](scrum.md): Its delivery life cycle extends the Scrum construction cycle with a start and a release phase.
* this derived-from [Rational Unified Process (RUP)](rational-unified-process.md): The authors say it takes governance ideas and milestones from OpenUP and other agile forms of the Unified Process, an indirect link to this one.
* this alternative-to [Scaled Agile Framework](scaled-agile-framework.md): The authors call SAFe one set of process decisions that their framework can arrive at.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^dad-intro]: Scott Ambler, Mark Lines (2011). [Disciplined Agile Delivery: An introduction (IBM white paper)](https://web.archive.org/web/20130529060432id_/http://public.dhe.ibm.com/common/ssi/ecm/en/raw14261usen/RAW14261USEN.PDF). Primary source, accessed 2026-12-27.

[^scaling]: Scott Ambler, Mark Lines (2014). [Scaling Agile Software Development: Disciplined Agility at Scale](https://web.archive.org/web/20140618022031id_/http://disciplinedagileconsortium.org:80/Resources/Documents/ScalingAgileSoftwareDevelopment.pdf). Primary source, accessed 2026-12-27.

[^verwijs-2023]: Christiaan Verwijs, Daniel Russo (2023). [Do Agile Scaling Approaches Make A Difference? An Empirical Comparison of Team Effectiveness Across Popular Scaling Approaches](https://arxiv.org/abs/2310.06599). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
