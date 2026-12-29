---
type: Process
title: Nexus
description: Ken Schwaber's framework that adds an integration team and dependency events around Scrum for about three to nine teams.
x-pb-id: nexus
x-pb-kind: framework
x-pb-layer: scaling
x-pb-origin:
  by: [Ken Schwaber, Scrum.org]
  year: 2015
  source: guide
x-pb-relations:
  - to: scrum
    type: derived-from
    note: The guide uses Scrum as its building block and keeps its roles, while adding to its events and replacing the team Sprint Reviews with one Nexus Sprint Review.
  - to: scaled-agile-framework
    type: reaction-to
    note: Schwaber said that the appearance of SAFe and DaD motivated him to write it.
  - to: scrum-of-scrums
    type: derived-from
    note: Schwaber said the Scrum of Scrums is now part of the Nexus Daily Scrum.
  - to: large-scale-scrum
    type: alternative-to
    note: Both keep one Product Backlog for several teams; Nexus adds a team that owns integration.
x-pb-solves:
  - problem: late-integration
    how: An Integration Team is accountable for an Integrated Increment at least every Sprint.
    evidence: origin
    source: guide
  - problem: cross-team-dependencies
    how: Refinement, planning and a daily meeting make dependencies visible and try to remove them.
    evidence: origin
    source: guide
  - problem: unfinished-counted-done
    how: All teams follow one Definition of Done for the Integrated Increment.
    evidence: origin
    source: guide
x-pb-does-not-solve:
  - problem: priorities-unaligned
    how: One Product Backlog orders the work of one product, and nothing in the guide ties separate products together.
    evidence: reading
x-pb-fit:
  - when: { team-count: several }
    effect: fits
    why: The guide describes about three to nine Scrum Teams on one Product Backlog.
    evidence: origin
    source: guide
  - when: { team-count: many }
    effect: strains
    why: The guide stops at about nine teams.
    evidence: reading
  - when: { team-count: one }
    effect: strains
    why: With one team there is nothing to integrate across teams.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page do not discuss AI.
  source: guide
x-pb-sources:
  - key: guide
    title: "Nexus Guide, The Definitive Guide to Nexus: The exoskeleton of scaled Scrum development (version 1.0, July 2015)"
    author: [Ken Schwaber, Scrum.org]
    year: 2015
    url: https://kenschwaber.files.wordpress.com/2015/06/nexusguide_v1-0.pdf
    kind: primary
    accessed: 2026-12-27
  - key: blog
    title: Nexus
    author: Ken Schwaber
    year: 2015
    url: https://kenschwaber.wordpress.com/2015/09/14/nexus/
    kind: primary
    accessed: 2026-12-27
  - key: qa
    title: Nexus Guide for Scrum is Published
    author: Ben Linders
    year: 2015
    url: https://www.infoq.com/news/2015/09/nexus-guide-scrum-published/
    kind: commentary
    accessed: 2026-12-27
  - key: conboy-2019
    title: "Implementing Large-Scale Agile Frameworks: Challenges and Recommendations"
    author: [Kieran Conboy, Noel Carroll]
    year: 2019
    url: https://arxiv.org/abs/1901.08130
    kind: field
    accessed: 2026-12-27
x-pb-kit: nexus
x-pb-reviewed: 2026-12-27
---
Nexus is a framework from Ken Schwaber and Scrum.org for about three to nine Scrum Teams that work from one Product Backlog. Its aim is one integrated, finished increment at least every Sprint.[^guide] This page describes version 1.0 of the Nexus Guide, from July 2015. We did not read the current guide, so later changes are not covered.

## At a glance

![A Nexus Sprint on a time axis: three teams work in parallel and integrate into one Integrated Increment several times during the Sprint, a daily Nexus Daily Scrum sends integration issues back to the teams, and the Nexus Sprint Review inspects the Increment at the end](nexus.svg)

Time runs from left to right across one Sprint. All teams often merge what they build into one shared, testable environment. Representatives look for integration issues each day and take them back to the teams' own Daily Scrums. The Sprint Review inspects the Integrated Increment at the end.[^guide] **Our reading:** how often and when the merges fall in the drawing is illustrative.

## Words used here

| Word | What it means here |
|---|---|
| Integrated Increment | All the integrated work of the Nexus, which must be usable and potentially releasable.[^guide] |
| Nexus Integration Team | A Product Owner, a Scrum Master and members who coordinate and are accountable for the teams' work coming together.[^guide] **Our reading:** it is not there to do every team's merging for them. |
| Sprint | The fixed period that all the teams work in, with at least one integrated, finished increment by its end.[^guide] |
| Refinement | Here also work across teams: forecasting which team will take which item, and finding the dependencies between them.[^guide] |

## Where it comes from

Schwaber published Nexus in 2015.[^blog] He said that large organizations were buying enterprise methods, naming SAFe and DaD, that did not explain how to scale the software work itself. He developed Nexus for that part.[^qa]

The guide adds to Scrum a Nexus Integration Team of a Product Owner, a Scrum Master and integration members. It adds a Nexus Sprint Backlog and events for planning, a daily check, review and retrospective.[^guide]

## What it solves

- **Integration that nobody owns.** The Integration Team is accountable for all teams' work coming together.[^guide]
- **Dependencies found too late.** Refinement across teams identifies which team will take which item and what depends on what.[^guide]
- **Integration put off.** Schwaber wrote that many scaled efforts delay integration, and that Nexus requires it at Sprint boundaries.[^blog]
- **Problems that stay in one team.** The retrospective runs in three parts, so shared issues reach every team and return as actions.[^guide]

## What it does not solve

- **Our reading:** it covers the software development of a product. Schwaber described its scope as starting from an existing backlog, budget, goal and scope.[^qa]
- **Our reading:** it sets no method for choosing which products an organization funds.
- **Our reading:** an Integration Team cannot make a code base easy to integrate. The tests and architecture have to support it.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Three to nine teams on one product | fits | This is the range the guide describes.[^guide] |
| Many dependencies between teams | fits | Refinement exists to find and reduce them.[^guide] |
| Ten or more teams | strains | **Our reading:** the guide stops at about nine. |
| Teams on unrelated products | strains | **Our reading:** the framework rests on one backlog and one increment. |

## Strengths and weaknesses

- Schwaber writes that it builds on Scrum, so teams keep what they know.[^blog]
- **Our reading:** it is rigid. The guide says its roles, artifacts, events and rules cannot be changed, and that using parts is not Nexus.[^guide]
- **Our reading:** a representative's daily meeting adds one more step between a developer and the problem that another team caused.

## How it goes wrong

- **Our reading:** the Integration Team does the integrating alone, although the guide has the teams develop and integrate their own work.[^guide]
- **Only parts are used.** The guide says that the result is then not Nexus.[^guide]
- **Framework terms mean different things to different people.** A study of 13 implementations names Nexus among the frameworks in its summary, though its table of cases names no Nexus adoption, and found inconsistent understanding of concepts.[^conboy-2019]
- **Our reading:** the daily meeting becomes a status report and dependencies are recorded but not removed.

## How to adopt it

**Our reading:** these six steps are one order in which teams that already run Scrum could put Nexus in place.

1. Put the teams on one Product Backlog with one Product Owner.
2. Form the Integration Team and give its work priority over members' other work.
3. Agree one Definition of Done for the Integrated Increment.
4. Refine items until teams can take them with few dependencies.
5. Integrate into a shared environment often, at least daily.
6. At each retrospective, ask what was left undone and why.

## How it relates

Schwaber says the [Scrum of Scrums](scrum-of-scrums.md), an idea in several of his books, never became part of the Scrum Guide and is taken up by the Nexus Daily Scrum.[^qa] It builds on [Scrum](scrum.md). [Large-Scale Scrum](large-scale-scrum.md) also keeps one backlog but has no integration team.

## What changes with AI

The sources read for this page, from 2015 and 2019, do not discuss artificial intelligence.[^guide]

- **Our reading:** when agents write more code, merging it becomes the dependency to watch, so the daily integration check matters more than before.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^guide]: Ken Schwaber, Scrum.org (2015). [Nexus Guide, The Definitive Guide to Nexus: The exoskeleton of scaled Scrum development (version 1.0, July 2015)](https://kenschwaber.files.wordpress.com/2015/06/nexusguide_v1-0.pdf). Primary source, accessed 2026-12-27.

[^blog]: Ken Schwaber (2015). [Nexus](https://kenschwaber.wordpress.com/2015/09/14/nexus/). Primary source, accessed 2026-12-27.

[^qa]: Ben Linders (2015). [Nexus Guide for Scrum is Published](https://www.infoq.com/news/2015/09/nexus-guide-scrum-published/). Commentary, accessed 2026-12-27.

[^conboy-2019]: Kieran Conboy, Noel Carroll (2019). [Implementing Large-Scale Agile Frameworks: Challenges and Recommendations](https://arxiv.org/abs/1901.08130). Field study or report, accessed 2026-12-27.
