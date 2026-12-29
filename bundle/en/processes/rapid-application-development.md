---
type: Process
title: Rapid Application Development
description: A way of building systems fast through heavy user involvement and repeated prototypes, associated with James Martin.
x-pb-id: rapid-application-development
x-pb-aliases: [RAD]
x-pb-kind: lifecycle-model
x-pb-layer: whole-effort
x-pb-origin:
  by: [James Martin]
  year: 1991
  source: shaydulin-2017
x-pb-relations:
  - to: iterative-and-incremental-development
    type: implements
    note: This site counts it as one, because it works through repeated prototypes that users judge.
  - to: timeboxing
    type: used-with
    note: An Agile Alliance glossary entry says Martin's 1991 book describes timeboxing at length in one chapter.
x-pb-solves:
  - problem: requirements-unstatable
    how: Users react to prototypes during design instead of only describing what they need in advance.
    evidence: reading
    source: shaydulin-2017
  - problem: stakeholder-feedback-late
    how: Key users stay involved from requirements into design, so they judge the system while it can still change.
    evidence: reading
    source: shaydulin-2017
  - problem: dates-slip
    how: Work done in a timebox ends on the agreed date, and what is left has to wait or be dropped.
    evidence: reading
    source: glossary-timebox
x-pb-does-not-solve:
  - problem: code-health-declines
    how: A 2017 comparison reports the concern that fast prototyping can push design quality aside, and marks RAD as lacking technical debt control.
    evidence: reading
    source: shaydulin-2017
  - problem: cross-team-dependencies
    how: A 2017 comparison marks RAD as focused on small teams, and the four phases it describes give no way to keep several teams from blocking each other.
    evidence: reading
    source: shaydulin-2017
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: Each round of prototypes is a chance to change what was asked for.
    evidence: reading
  - when: { customer-access: continuous }
    effect: fits
    why: The method leans on users who take part in design again and again.
    evidence: reading
    source: shaydulin-2017
  - when: { customer-access: milestones-only }
    effect: strains
    why: A 2017 comparison says results seem to be limited by the quality and commitment of the users the team can get.
    evidence: reading
    source: shaydulin-2017
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: A fixed end date needs something else to give, and such a contract has fixed the scope.
    evidence: reading
  - when: { cost-of-late-change: high }
    effect: strains
    why: Settling the design by trial assumes that changing it again stays affordable.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The RAD material cited here dates from before coding agents and does not discuss them.
x-pb-sources:
  - key: martin-record
    title: "Rapid application development"
    author: [James Martin]
    year: 1991
    url: https://archive.org/metadata/rapidapplication00mart/metadata
    kind: primary
    accessed: 2026-12-27
  - key: larman-2003
    title: "Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)"
    author: [Craig Larman, Victor R. Basili]
    year: 2003
    url: https://www.cs.umd.edu/~basili/publications/journals/J90.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: glossary-timebox
    title: "Agile Alliance Glossary: Timebox"
    author: [Agile Alliance]
    year: n.d.
    url: https://agilealliance.org/glossary/timebox/
    kind: commentary
    accessed: 2026-12-27
  - key: shaydulin-2017
    title: "To Agile, or not to Agile: A Comparison of Software Development Methodologies"
    author: [Ruslan Shaydulin, Justin Sybrandt]
    year: 2017
    url: https://arxiv.org/abs/1704.07469
    kind: commentary
    accessed: 2026-12-27
  - key: review-1999
    title: "Rapid application development (RAD): an empirical review"
    author: [Paul Beynon-Davies, C. Carne, H. Mackay, D. Tudhope]
    year: 1999
    url: https://ideas.repec.org/a/taf/tjisxx/v8y1999i3p211-223.html
    kind: field
    accessed: 2026-12-27
  - key: case-2000
    title: "'It's lots of bits of paper and ticks and post-it notes and things . . .': a case study of a rapid application development project"
    author: [Paul Beynon-Davies, H. Mackay, D. Tudhope]
    year: 2000
    url: https://api.crossref.org/works/10.1046/j.1365-2575.2000.00080.x
    kind: field
    accessed: 2026-12-27
  - key: users-2000
    title: "Reconfiguring the User: Using Rapid Application Development"
    author: [Hugh Mackay, Chris Carne, Paul Beynon-Davies, Doug Tudhope]
    year: 2000
    url: https://api.crossref.org/works/10.1177/030631200030005004
    kind: field
    accessed: 2026-12-27
  - key: berger-2009
    title: "The utility of rapid application development in large-scale, complex projects"
    author: [Hilary Berger, Paul Beynon-Davies]
    year: 2009
    url: https://api.crossref.org/works/10.1111/j.1365-2575.2009.00329.x
    kind: field
    accessed: 2026-12-27
x-pb-kit: { none: "The accounts this page relies on give too little to start it from, so take the evolutionary prototyping or timeboxing kit, or read the Dynamic Systems Development Method page." }
x-pb-reviewed: 2026-12-27
---
Rapid Application Development (RAD) builds a system quickly by keeping users involved and putting prototypes in front of them while the design is still open. James Martin proposed it in a book published in 1991. The book itself was not read for this page, which relies on later accounts.[^martin-record][^shaydulin-2017]

## At a glance

![Four phases on one time axis: requirements planning, user design, construction and cutover. Short arcs in user design run from one prototype to the next as users try each. Construction, shown in a timebox as our reading, ends at a fixed date with work left over, and cutover ends with the system in use](rapid-application-development.svg)

Time runs from left to right. A 2017 comparison of methods gives four phases: requirements planning, user design, construction and cutover. Users help settle the requirements and stay involved in design, where prototypes can appear early.[^shaydulin-2017] In the figure, each arc runs from a prototype to the point where users have judged it.

**Our reading:** the timebox marked on construction shows how RAD can protect a date. The sources cited here tie Martin to timeboxing but do not say which phase is boxed, and work left over is our illustration.[^glossary-timebox][^larman-2003]

## Words used here

| Word | What it means here |
|---|---|
| Prototype | **Our reading:** an early version that users try so that the design can change. Its code may end up in the product after rework. |
| User design | The design phase, in which users stay involved and prototypes can appear.[^shaydulin-2017] |
| Cutover | **Our reading:** the last phase, which moves the system into real use, including training and moving data. |
| Timebox | A fixed period after which the team stops and reviews what was done.[^glossary-timebox] |

## Where it comes from

The Internet Archive catalogs the book as "Rapid application development" by James Martin, published by Macmillan in 1991.[^martin-record] According to a history of iterative development, Martin took his inspiration from timeboxing work at DuPont, led by Scott Shultz in the mid-1980s.[^larman-2003]

In January 1994, 16 RAD practitioners met in the United Kingdom to discuss the definition of a standard iterative process for it. The group drew on Martin's teaching, and its process eventually became the Dynamic Systems Development Method.[^larman-2003]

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

## How it goes wrong

- **Our reading:** watch how the user role shifts. The abstract of an ethnographic study argues that designers configure their users and are also configured, by users and by their own organizations. It calls the line between user and designer fluid, and reports no failure from this.[^users-2000]
- **Our reading:** treat large, complex work as an open question. The abstract of a long-term study of a commercial RAD-like method, on a large UK public sector project, questions established wisdom about adopting agile development in such settings. It does not say which way.[^berger-2009]
- **Our reading:** the prototype ships as the product without the rework it needs, and the team pays for it in every later change.[^shaydulin-2017]
- **Our reading:** one convenient person stands in for all users, and the system fits that person.

## How to adopt it

1. **Our reading:** name the users who will take part, and agree how much of their time you get before you start.
2. **Our reading:** hold a short requirements planning session with them and the other stakeholders.[^shaydulin-2017]
3. **Our reading:** build a prototype of the riskiest part, let users try it, and change it. Repeat.[^shaydulin-2017]
4. **Our reading:** put each round of work in a timebox, and decide beforehand what may be dropped.[^glossary-timebox]
5. **Our reading:** plan the cutover early, including training and moving data, and decide which prototype code must be rewritten.

## How it relates

[Timeboxing](timeboxing.md) is the practice of working to a fixed period. A glossary entry says that in 1988 the timebox was described as a cornerstone of a prototyping approach used at a DuPont spin-off. It says Martin's book describes it at length in one chapter.[^glossary-timebox]

The [Dynamic Systems Development Method](dynamic-systems-development-method.md) grew out of the 1994 effort to standardize a RAD process.[^larman-2003]

**Our reading:** RAD belongs with [iterative and incremental development](iterative-and-incremental-development.md). Its prototypes overlap with [evolutionary prototyping](evolutionary-prototyping.md), but RAD is a whole set of phases, not one technique.[^shaydulin-2017]

## What changes with AI

- **Our reading:** the sources on this page do not discuss coding agents, so the two points below are untested.
- **Our reading:** if agents build prototypes faster than users can try them, the users' time sets the pace. Book their sessions before you decide how many prototypes to build.
- **Our reading:** the pull to ship a prototype as it is grows when it looks finished. Decide what will be reviewed or rewritten before cutover.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^martin-record]: James Martin (1991). [Rapid application development](https://archive.org/metadata/rapidapplication00mart/metadata). Primary source, accessed 2026-12-27.

[^larman-2003]: Craig Larman, Victor R. Basili (2003). [Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)](https://www.cs.umd.edu/~basili/publications/journals/J90.pdf). Commentary, accessed 2026-12-27.

[^glossary-timebox]: Agile Alliance (n.d.). [Agile Alliance Glossary: Timebox](https://agilealliance.org/glossary/timebox/). Commentary, accessed 2026-12-27.

[^shaydulin-2017]: Ruslan Shaydulin, Justin Sybrandt (2017). [To Agile, or not to Agile: A Comparison of Software Development Methodologies](https://arxiv.org/abs/1704.07469). Commentary, accessed 2026-12-27.

[^review-1999]: Paul Beynon-Davies, C. Carne, H. Mackay, D. Tudhope (1999). [Rapid application development (RAD): an empirical review](https://ideas.repec.org/a/taf/tjisxx/v8y1999i3p211-223.html). Field study or report, accessed 2026-12-27.

[^case-2000]: Paul Beynon-Davies, H. Mackay, D. Tudhope (2000). ['It's lots of bits of paper and ticks and post-it notes and things . . .': a case study of a rapid application development project](https://api.crossref.org/works/10.1046/j.1365-2575.2000.00080.x). Field study or report, accessed 2026-12-27.

[^users-2000]: Hugh Mackay, Chris Carne, Paul Beynon-Davies, Doug Tudhope (2000). [Reconfiguring the User: Using Rapid Application Development](https://api.crossref.org/works/10.1177/030631200030005004). Field study or report, accessed 2026-12-27.

[^berger-2009]: Hilary Berger, Paul Beynon-Davies (2009). [The utility of rapid application development in large-scale, complex projects](https://api.crossref.org/works/10.1111/j.1365-2575.2009.00329.x). Field study or report, accessed 2026-12-27.
