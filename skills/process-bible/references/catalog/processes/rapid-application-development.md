# Rapid Application Development

`rapid-application-development` · lifecycle-model · The whole effort · also called RAD

A way of building systems fast through heavy user involvement and repeated prototypes, associated with James Martin.

* This page as Markdown: https://process-bible.koeda.me/processes/rapid-application-development.md
* Origin: James Martin, 1991
* Starter kit: nothing to start: The accounts this page relies on give too little to start it from, so take the evolutionary prototyping or timeboxing kit, or read the Dynamic Systems Development Method page.
* With AI (no-change-reported): The RAD material cited here dates from before coding agents and does not discuss them.

## Words used here

| Word | What it means here |
|---|---|
| Prototype | **Our reading:** an early version that users try so that the design can change. Its code may end up in the product after rework. |
| User design | The design phase, in which users stay involved and prototypes can appear.[^shaydulin-2017] |
| Cutover | **Our reading:** the last phase, which moves the system into real use, including training and moving data. |
| Timebox | A fixed period after which the team stops and reviews what was done.[^glossary-timebox] |

## What it solves

- **Our reading:** users who cannot say what they need can react to a prototype. The 2017 comparison says that, unlike traditional agile methods, RAD puts prototypes ahead of partly working deliverables, so user feedback can be taken in early and continuously.[^shaydulin-2017]
- **Our reading:** a long wait for users' judgement gets shorter, because they take part in design and not only in requirements.[^shaydulin-2017]
- **Our reading:** a date can hold when work sits in a timebox, a fixed period after which the team stops and reviews what was done.[^glossary-timebox]

## What it does not solve

- **Poor design under speed.** The 2017 comparison reports the concern, citing others, that the rapid pace of prototyping can produce poor design as developers chase short-term function and ignore technical debt.[^shaydulin-2017]
- **Our reading:** it does not settle disagreement among users. The comparison notes that it can become unclear how to proceed when users disagree. It says sorting users into roles can clarify many such points.[^shaydulin-2017]
- **Our reading:** the four phases, as the comparison describes them, do not address coordination between several teams.[^shaydulin-2017]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements are still forming | fits | **Our reading:** every round of prototypes can change them.[^shaydulin-2017] |
| Users can take part often | fits | **Our reading:** the method leans on them. The abstract of a 2000 case study says RAD is noted for high user involvement.[^case-2000] |
| Users appear only at milestones | strains | **Our reading:** the comparison says results seem to be limited by the quality and commitment of the users the team can get.[^shaydulin-2017] |
| Scope is fixed by contract | strains | **Our reading:** a fixed end date leaves only scope to give way, and the contract has taken that away.[^glossary-timebox] |
| Late changes are very expensive | strains | **Our reading:** settling a design by trial assumes another change stays affordable.[^shaydulin-2017] |

## Strengths and weaknesses

- **Our reading:** user involvement is the main reason to try it. The abstract of a 2000 case study says RAD is noted for high user involvement and iterative prototyping. It reports no gain from either.[^case-2000]
- **Weakness:** its results seem to be limited by the quality and commitment of the users available.[^shaydulin-2017]
- **Weakness of the record:** the abstract of a 1999 review says RAD was much discussed by practitioners, with comparatively little research data.[^review-1999]
- **Our reading:** treat promises of speed with care. None of the texts and abstracts cited here reports how much faster RAD is than another way of working.

The empirical studies of RAD cited here were read only as abstracts. The abstract of the 1999 review says it discusses seven case studies of RAD projects from a three-year research project and compares each with issues relating to RAD principles. It does not state the results.[^review-1999] A 2000 ethnographic study of one project set out to contrast RAD theory with practice, and its abstract speaks of possible revisions to RAD's prescriptions.[^case-2000]

## How to adopt it

1. **Our reading:** name the users who will take part, and agree how much of their time you get before you start.
2. **Our reading:** hold a short requirements planning session with them and the other stakeholders.[^shaydulin-2017]
3. **Our reading:** build a prototype of the riskiest part, let users try it, and change it. Repeat.[^shaydulin-2017]
4. **Our reading:** put each round of work in a timebox, and decide beforehand what may be dropped.[^glossary-timebox]
5. **Our reading:** plan the cutover early, including training and moving data, and decide which prototype code must be rewritten.

## How it goes wrong

- **Our reading:** watch how the user role shifts. The abstract of an ethnographic study argues that designers configure their users and are also configured, by users and by their own organizations. It calls the line between user and designer fluid, and reports no failure from this.[^users-2000]
- **Our reading:** treat large, complex work as an open question. The abstract of a long-term study of a commercial RAD-like method, on a large UK public sector project, questions established wisdom about adopting agile development in such settings. It does not say which way.[^berger-2009]
- **Our reading:** the prototype ships as the product without the rework it needs, and the team pays for it in every later change.[^shaydulin-2017]
- **Our reading:** one convenient person stands in for all users, and the system fits that person.

## Problems it addresses

* `requirements-unstatable`: **Our reading:** Users react to prototypes during design instead of only describing what they need in advance.[^shaydulin-2017]
* `stakeholder-feedback-late`: **Our reading:** Key users stay involved from requirements into design, so they judge the system while it can still change.[^shaydulin-2017]
* `dates-slip`: **Our reading:** Work done in a timebox ends on the agreed date, and what is left has to wait or be dropped.[^glossary-timebox]

## Problems it is named as not solving

* `code-health-declines`: **Our reading:** A 2017 comparison reports the concern that fast prototyping can push design quality aside, and marks RAD as lacking technical debt control.[^shaydulin-2017]
* `cross-team-dependencies`: **Our reading:** A 2017 comparison marks RAD as focused on small teams, and the four phases it describes give no way to keep several teams from blocking each other.[^shaydulin-2017]

## The rows the chooser weighs

* Fits `requirements=evolving`: **Our reading:** Each round of prototypes is a chance to change what was asked for.
* Fits `customer-access=continuous`: **Our reading:** The method leans on users who take part in design again and again.[^shaydulin-2017]
* Strains `customer-access=milestones-only`: **Our reading:** A 2017 comparison says results seem to be limited by the quality and commitment of the users the team can get.[^shaydulin-2017]
* Strains `work-type=fixed-scope-contract`: **Our reading:** A fixed end date needs something else to give, and such a contract has fixed the scope.
* Strains `cost-of-late-change=high`: **Our reading:** Settling the design by trial assumes that changing it again stays affordable.

## Relations

* this implements [Iterative and incremental development](iterative-and-incremental-development.md): This site counts it as one, because it works through repeated prototypes that users judge.
* this used-with [Timeboxing](timeboxing.md): An Agile Alliance glossary entry says Martin's 1991 book describes timeboxing at length in one chapter.
* [Adaptive Software Development](adaptive-software-development.md) derived-from this: The publisher says one goal of the book is to add rigor and discipline to the RAD approach.
* [Dynamic Systems Development Method](dynamic-systems-development-method.md) derived-from this: A talk co-presented by a DSDM Consortium director says DSDM evolved from RAD.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^glossary-timebox]: Agile Alliance (n.d.). [Agile Alliance Glossary: Timebox](https://agilealliance.org/glossary/timebox/). Commentary, accessed 2026-12-27.

[^shaydulin-2017]: Ruslan Shaydulin, Justin Sybrandt (2017). [To Agile, or not to Agile: A Comparison of Software Development Methodologies](https://arxiv.org/abs/1704.07469). Commentary, accessed 2026-12-27.

[^review-1999]: Paul Beynon-Davies, C. Carne, H. Mackay, D. Tudhope (1999). [Rapid application development (RAD): an empirical review](https://ideas.repec.org/a/taf/tjisxx/v8y1999i3p211-223.html). Field study or report, accessed 2026-12-27.

[^case-2000]: Paul Beynon-Davies, H. Mackay, D. Tudhope (2000). ['It's lots of bits of paper and ticks and post-it notes and things . . .': a case study of a rapid application development project](https://api.crossref.org/works/10.1046/j.1365-2575.2000.00080.x). Field study or report, accessed 2026-12-27.

[^users-2000]: Hugh Mackay, Chris Carne, Paul Beynon-Davies, Doug Tudhope (2000). [Reconfiguring the User: Using Rapid Application Development](https://api.crossref.org/works/10.1177/030631200030005004). Field study or report, accessed 2026-12-27.

[^berger-2009]: Hilary Berger, Paul Beynon-Davies (2009). [The utility of rapid application development in large-scale, complex projects](https://api.crossref.org/works/10.1111/j.1365-2575.2009.00329.x). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
