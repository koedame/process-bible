---
type: Process
title: Rational Unified Process (RUP)
description: A configurable, iterative process product from Rational with four phases, four milestones and nine core workflows.
x-pb-id: rational-unified-process
x-pb-kind: framework
x-pb-layer: whole-effort
x-pb-aliases: [RUP, Rational Unified Process]
x-pb-origin:
  by: [Rational Software]
  year: 1998
  source: johansson-2001
x-pb-relations:
  - to: iterative-and-incremental-development
    type: implements
    note: RUP runs a project as iterations, each ending in an executable release, grouped into four phases.
  - to: waterfall-model
    type: reaction-to
    note: Rational's white paper says today's sophisticated systems cannot be defined, designed, built and tested in sequence, and answers with iterations.
  - to: extreme-programming
    type: alternative-to
    note: A 2002 review says RUP is not generally considered particularly agile but can be adjusted that way, and describes dX, a minimal version of RUP that mimics XP's principles.
x-pb-solves:
  - problem: big-risks-ignored
    how: Each stage addresses the highest risks, and elaboration has to resolve the major ones before full construction.
    evidence: origin
    source: gornik-2001
  - problem: plan-cannot-change
    how: Iterations make tactical changes to requirements, features or schedule easier to take in.
    evidence: origin
    source: gornik-2001
  - problem: investment-unchecked
    how: Milestones after inception and elaboration can cancel the project or send it back to be considerably rethought.
    evidence: origin
    source: gornik-2001
  - problem: late-integration
    how: Every iteration ends in an executable subset of the product, so parts have to run together long before the end.
    evidence: reading
    source: gornik-2001
x-pb-does-not-solve:
  - problem: one-size-process
    how: A 2002 review says RUP gives no clear implementation guidelines by project size or criticality, and leaves tailoring entirely to the user.
    evidence: field
    source: abrahamsson-2002
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: Iterations are meant to build understanding of the problem through successive refinement.
    evidence: origin
    source: gornik-2001
  - when: { work-type: fixed-scope-contract }
    effect: fits
    why: Elaboration aims at a fidelity that would, conceptually, let an organization commit to a fixed-price construction phase.
    evidence: origin
    source: gornik-2001
  - when: { audit: traceability-required }
    effect: fits
    why: Use cases give traceable threads through development, and change management describes how to keep a record of who changed what and why.
    evidence: origin
    source: gornik-2001
  - when: { team-count: one }
    effect: strains
    why: The complete version lists over a hundred artifacts and thirty roles, so a small team has to cut it down before it pays off.
    evidence: reading
    source: abrahamsson-2002
x-pb-ai-era:
  status: no-change-reported
  summary: Revision 11/01 of Rational's white paper describes roles, artifacts and tools and does not mention AI.
  source: gornik-2001
x-pb-sources:
  - key: gornik-2001
    title: "IBM Rational Unified Process: Best Practices for Software Development Teams"
    author: [Davor Gornik]
    year: 2001
    url: https://public.dhe.ibm.com/software/rational/web/whitepapers/2003/rup_bestpractices.pdf
    kind: primary
    accessed: 2026-12-27
  - key: abrahamsson-2002
    title: "Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)"
    author: [Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta]
    year: 2002
    url: https://arxiv.org/abs/1709.08439
    kind: commentary
    accessed: 2026-12-27
  - key: johansson-2001
    title: "Användandet av Rational Unified Process - ett steg mot ökad processkvalitet?"
    author: [Anna Johansson, Christina Olsson]
    year: 2001
    url: https://www.diva-portal.org/smash/get/diva2:1030611/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
  - key: mattsson-2002
    title: "RUP - i teori och praktik"
    author: [Annelie Mattsson, Linda Fransson]
    year: 2002
    url: https://www.diva-portal.org/smash/get/diva2:831586/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: rational-unified-process
x-pb-reviewed: 2026-12-27
---
The Rational® Unified Process (RUP) is a software engineering process published as a product by Rational Software, later IBM Rational. It is a searchable knowledge base of guidelines, templates and tool mentors that a team configures for its project.[^gornik-2001]

## At a glance

![RUP on a time axis: inception, elaboration, construction and transition, each made of iterations that end in an executable release, with a milestone gate at the end of each phase](rational-unified-process.svg)

Time runs from left to right through four phases. Inside each phase, iterations end in a release, internal or external, of an executable part of the product. The milestones ask whether to go on: a project that fails either of the first two may be stopped or considerably rethought, and failing the third may postpone transition by one release.[^gornik-2001] The widths are schematic.

## Words used here

| Word | What it means here |
|---|---|
| Iteration | A complete development loop inside a phase that ends in a release, internal or external, of an executable part of the product.[^gornik-2001] |
| Milestone | The point at the end of a phase where the project is judged, and may be stopped or rethought.[^gornik-2001] **Our reading:** it is not only a date on a plan. |
| Worker | A role with its behavior and responsibilities, like a hat that a person wears. One person may wear several.[^gornik-2001] |
| Artifact | A piece of information that the process produces, changes or uses, such as a model or a plan.[^gornik-2001] **Our reading:** it does not mean a build output only. |
| Workflow | A meaningful sequence of activities that produces a valuable result.[^gornik-2001] The workflows are revisited in iteration after iteration.[^gornik-2001] |
| Development case | The record of how one project departs from the full process.[^abrahamsson-2002] |

## Where it comes from

Ivar Jacobson created the Objectory process in Sweden in 1987, drawing on his experience at Ericsson. Rational and Objectory AB merged in 1995, and the combined work became the Rational Objectory Process. RUP is its direct successor, and it uses the Unified Modeling Language (UML) for its models.[^gornik-2001] A 2001 Swedish bachelor thesis dates the first RUP release to 1998.[^johansson-2001]

The white paper names six best practices: develop iteratively, manage requirements, use component-based architectures, model visually, verify quality and control changes. It calls them best because successful organizations are observed to use them commonly, more than because their value can be measured precisely.[^gornik-2001]

The process has two dimensions. Time holds phases and iterations. The static side holds roles (called workers), activities, artifacts and nine core workflows such as requirements, test and configuration management. The names of the six engineering workflows can suggest waterfall phases, but the workflows are revisited again and again.[^gornik-2001]

## What it solves

- **Late risk.** The iterative approach addresses the highest risks at every stage, and elaboration has to resolve the major ones before construction.[^gornik-2001]
- **Changing needs.** Iterations make it easier to take in tactical changes to requirements, features or schedule.[^gornik-2001]
- **Spending without a checkpoint.** A project that fails the first or second milestone may be cancelled or considerably rethought.[^gornik-2001]
- **Our reading:** late integration becomes harder to hide, because each iteration has to end in an executable release.[^gornik-2001]

## What it does not solve

- **Choosing what to leave out.** A 2002 review says RUP gives no clear implementation guidance by project size or criticality, and leaves tailoring entirely to the user.[^abrahamsson-2002] The white paper says a Development Kit gives guidelines for customizing the process.[^gornik-2001]
- **Faster development.** A thesis reports one of its informants saying, in translation from Swedish, that system quality gets better but building the system does not go faster.[^johansson-2001]
- **Parallel, dependent projects.** A small Swedish survey names support for projects that run in parallel and depend on each other as a possible improvement.[^mattsson-2002]
- **Getting tools to work.** The white paper says the process does not cover certain aspects, such as selecting, acquiring and making the tools work, and maintaining the development environment.[^gornik-2001] The 2002 review, by contrast, lists selecting and acquiring tools among the activities of the environment workflow.[^abrahamsson-2002]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements are expected to change | fits | Iterations are meant to build understanding through successive refinement.[^gornik-2001] |
| A fixed price must be committed partway through | fits | Elaboration aims at a fidelity that would, conceptually, let an organization commit to a fixed-price construction phase.[^gornik-2001] |
| Traceability is required | fits | Use cases give traceable threads, and change management can keep an audit trail.[^gornik-2001] |
| Late changes are very costly | workable | **Our reading:** the early architecture work and the milestones help, but someone still has to stop or redirect the project when a milestone fails. |
| One small team | strains | **Our reading:** the white paper says RUP fits small teams,[^gornik-2001] but the cutting is work they must do first. |

## Strengths and weaknesses

- The white paper says some organizations can use it as it is, but many circumstances call for tailoring.[^gornik-2001]
- It is large. The 2002 review counts over a hundred artifacts in the complete version and thirty roles.[^abrahamsson-2002]
- In a thesis with informants at four Swedish IT companies, three of the four informants found RUP complex, and the authors report that it takes long to learn. All said they had adapted it to their company.[^johansson-2001]
- The same authors saw a tendency toward higher process quality, going by the informants' accounts. They warned that the informants might be RUP enthusiasts and found no objective evaluation at the time.[^johansson-2001]
- In a 2002 thesis, three of six companies contacted in one Swedish county answered a questionnaire. Its authors found them apparently satisfied, and say their basis was weak.[^mattsson-2002]
- The 2002 review suggests that sales of Rational's popular supporting tools may partly explain RUP's success.[^abrahamsson-2002]

## How it goes wrong

- **Artifacts for their own sake.** The white paper warns against following the process blindly and producing artifacts of little value.[^gornik-2001]
- **Our reading:** the process can become waterfall with new names. A team treats inception as requirements, elaboration as design and construction as coding, and ships nothing that runs until the end.
- **Customizations that are hard to carry forward.** The more a team customizes the process, the harder it is to move the changes to later releases. The white paper says the Development Kit describes ways to reduce that work.[^gornik-2001]
- **Few people who understand it.** One surveyed company said only a few people on a project had the basic knowledge to handle the process smoothly. The thesis authors blame the organization, since the product includes guidelines.[^mattsson-2002]
- **Our reading:** watch for user feedback saved for transition. The white paper says feedback by then should be confined mainly to tuning, configuring, installation and usability.[^gornik-2001]

## How to adopt it

The 2002 review, drawing on Philippe Kruchten's 2000 book, describes adoption as a repeated six-step program that adds practices in increments, and says a pilot on a suitable project is suggested. RUP can often be adopted, in whole or in part, "out of the box", Kruchten claims, but in many cases thorough configuration is suggested, which yields a "development case" listing the departures from the full process.[^abrahamsson-2002]

**Our reading:** do not start from the full catalog. Start with no artifacts, add only those that someone will read, and record the result in the development case. Agree the questions for each of the four milestones and who answers them, set an iteration length, and require a running build at the end of each one. Licensing and support for Rational's product are a separate question to check with IBM.

## How it relates

RUP is one form of [iterative and incremental development](iterative-and-incremental-development.md), set against the [waterfall model](waterfall-model.md).[^gornik-2001] Robert Martin's dX, a minimal version of RUP, deliberately mimics the principles of [Extreme Programming](extreme-programming.md).[^abrahamsson-2002]

**Our reading:** the [spiral model](spiral-model.md) is a relative, since it also lets risk drive the order of work. The white paper cites Boehm's 1988 article on it.[^gornik-2001]

## What changes with AI

The copy cited here is revision 11/01 of the white paper, reprinted by IBM in 2003. It does not mention AI.[^gornik-2001]

- **Our reading:** a model can draft use cases, design models and plans in minutes, so unread documents become a larger risk. Keep the artifact list short.
- **Our reading:** the milestone questions still need a person. At the Lifecycle Architecture milestone, watch the executable demonstration of the major risks, and do not accept a generated description of it.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^gornik-2001]: Davor Gornik (2001). [IBM Rational Unified Process: Best Practices for Software Development Teams](https://public.dhe.ibm.com/software/rational/web/whitepapers/2003/rup_bestpractices.pdf). Primary source, accessed 2026-12-27.

[^abrahamsson-2002]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)](https://arxiv.org/abs/1709.08439). Commentary, accessed 2026-12-27.

[^johansson-2001]: Anna Johansson, Christina Olsson (2001). [Användandet av Rational Unified Process - ett steg mot ökad processkvalitet?](https://www.diva-portal.org/smash/get/diva2:1030611/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^mattsson-2002]: Annelie Mattsson, Linda Fransson (2002). [RUP - i teori och praktik](https://www.diva-portal.org/smash/get/diva2:831586/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.
