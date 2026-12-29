---
type: Process
title: Blameless postmortem
description: A written and discussed review of an incident that asks how people's actions made sense at the time, without blaming anyone.
x-pb-id: blameless-postmortem
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-aliases: [Post-incident review, Incident retrospective]
x-pb-origin:
  by: [Etsy]
  year: 2012
  source: guide
x-pb-relations:
  - to: site-reliability-engineering
    type: part-of
    note: Google's SRE book treats blame-free postmortems as part of how SRE works.
  - to: after-action-review
    type: alternative-to
    note: Both look back at an event to learn from it; treating one as an alternative to the other is our reading.
x-pb-solves:
  - problem: failures-repeat
    how: It records contributing causes and follow-up actions aimed at systems and processes.
    evidence: field
    source: postmortem
  - problem: knowledge-silos
    how: Finished postmortems go into a shared repository, where others can find and learn from them.
    evidence: field
    source: postmortem
x-pb-does-not-solve:
  - problem: incidents-chaotic
    how: It happens after the event and does not organize the response.
    evidence: reading
  - problem: priorities-unaligned
    how: Its actions still compete with other work for people's time.
    evidence: reading
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: Lessons feed back into a system that keeps running.
    evidence: reading
  - when: { audit: traceability-required }
    effect: fits
    why: The written record shows what happened and what was decided.
    evidence: reading
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: Open records of mistakes can be hard to share across a contract boundary.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: Research at Microsoft uses a language model to predict an incident's root cause category and explain it.
  source: rcacopilot
x-pb-sources:
  - key: guide
    title: Debriefing Facilitation Guide
    author: [Etsy]
    year: n.d.
    url: https://github.com/etsy/DebriefingFacilitationGuide
    kind: primary
    accessed: 2026-12-27
  - key: postmortem
    title: "Postmortem Culture: Learning from Failure (Site Reliability Engineering, chapter 15)"
    author: [John Lunney, Sue Lueder]
    year: 2017
    url: https://sre.google/sre-book/postmortem-culture/
    kind: field
    accessed: 2026-12-27
  - key: workbook
    title: "Postmortem Culture: Learning from Failure (The Site Reliability Workbook, chapter 10)"
    author: [Daniel Rogers, Murali Suriar, Sue Lueder, Pranjal Deo, Divya Sudhakar]
    year: 2018
    url: https://sre.google/workbook/postmortem-culture/
    kind: primary
    accessed: 2026-12-27
  - key: space-2025
    title: "Learning From Software Failures: A Case Study at a National Space Research Center"
    author: [Dharun Anandayuvaraj, Tanmay Singla, Zain Hammadeh, Andreas Lund, Alexandra Holloway, James C. Davis]
    year: 2025
    url: https://arxiv.org/abs/2509.06301
    kind: field
    accessed: 2026-12-27
  - key: rcacopilot
    title: Automatic Root Cause Analysis via Large Language Models for Cloud Incidents
    author: [Yinfang Chen, Huaibing Xie, Minghua Ma, Yu Kang, et al.]
    year: 2023
    url: https://arxiv.org/abs/2305.15778
    kind: field
    accessed: 2026-12-27
x-pb-kit: blameless-postmortem
x-pb-reviewed: 2026-12-27
---
A blameless postmortem is a review of an incident that looks for what contributed to it without indicting any person. Google's book defines a postmortem as a written record of the incident, its impact, the actions taken, the root causes and the follow-ups.[^postmortem]

## At a glance

![Two time lines. Where people are blamed, what they saw stays with them and the same failure happens again. In a blameless postmortem, what each person did and saw goes into a discussion, and actions change systems and processes before the same conditions come again](blameless-postmortem.svg)

The figure is schematic, and the second incident in it is invented. Google's chapter warns that in a culture of blame people will not bring issues to light.[^postmortem] In the lower line, the discussion takes in what people did and saw, and the arrow running forward from the actions is the change to systems and processes for later work.[^postmortem]

## Words used here

| Word | What it means here |
|---|---|
| Incident | The event under review. Not every event gets a review: the team defines beforehand which ones need it, such as user-visible downtime beyond a set threshold or any data loss.[^postmortem] |
| Root cause | **Our reading:** a condition in a system or process that helped bring the incident about. There can be several, and a person is not one. |
| Action | A follow-up task from the review, with an owner and a priority, followed until it is closed.[^workbook] |
| Facilitator | **Our reading:** the person who leads the discussion. This page advises choosing someone who was not involved in the incident. |

## Where it comes from

In 2012, Etsy published a post about how it approaches learning from accidents and mistakes, including the "New View" of human error from the study of systems safety and human factors. It later released a Debriefing Facilitation Guide to complement the post with more practical guidance.[^guide] This page dates the software practice to the 2012 post. It draws on the guide's introduction, not on the post or the guide's chapters.

Google's book says blameless culture originated in healthcare and avionics, so the idea is older than its use in software.[^postmortem]

## What it solves

- **The same failure again.** Google writes a postmortem so that the causes are understood and preventive actions are put in place.[^postmortem]
- **People hiding what happened.** Google's chapter warns that in a culture of blame, people will not bring issues to light.[^postmortem]
- **Knowledge stuck with the responder.** Google adds each finished postmortem to a team or organization repository, so that others can find and learn from it.[^postmortem]

## What it does not solve

- **Fixing people.** Google's chapter says you cannot fix people, but you can fix systems and processes.[^postmortem]
- **Unfinished work.** Google's workbook quotes Treynor Sloss: "To our users, a postmortem without subsequent action is indistinguishable from no postmortem".[^workbook]
- **Our reading:** it does not organize the response while the outage runs.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A service that keeps running | fits | **Our reading:** lessons can be fed back into the same system. |
| Audits require a record | fits | **Our reading:** the document shows what happened and who decided what. |
| Work under a fixed-scope contract | strains | **Our reading:** sharing mistakes across the contract line may carry a cost. |

## Strengths and weaknesses

- **Strength:** removing blame gives people the confidence to escalate issues without fear.[^postmortem]
- **Weakness:** it costs time and effort. Google's chapter says so, and advises a trial period.[^postmortem]
- **Our reading:** someone has to learn to lead the discussion without drifting into blame.

## How it goes wrong

- **A weak write-up.** The workbook's bad example lacks context, omits details, gives action items the same priority, lists four owners for the document but little or no ownership for its entries, and reaches few readers. It was published four months after the incident, and the incident had happened again.[^workbook]
- **Never reviewed.** Google's chapter says an unreviewed postmortem might as well never have existed.[^postmortem]
- **Informal habit only.** A study that interviewed 10 research software engineers at a space research center found learning from failure informal and inconsistent. Recurring failures persisted without a set process.[^space-2025]
- **Our reading:** the word "blameless" is used while managers still judge people by the document.

## How to adopt it

1. Define beforehand which events need a postmortem, such as user-visible downtime beyond a set threshold or any data loss.[^postmortem]
2. **Our reading:** ask the people closest to the event to draft the timeline.
3. **Our reading:** choose a facilitator who was not involved.
4. **Our reading:** ask what people did and saw, and why it made sense to them then.
5. Give each action an owner and a priority, and follow them to closure.[^workbook]

## How it relates

Google's book treats it as part of [Site Reliability Engineering](site-reliability-engineering.md).[^postmortem] **Our reading:** an [after-action review](after-action-review.md) serves a similar purpose outside software incidents. The [Incident Command System for software incidents](incident-command-system-for-software-incidents.md) covers the response that comes before it.

## What changes with AI

- One paper describes RCACopilot, a system that collects diagnostic data for a cloud incident and uses a language model to predict its root cause category, with an explanation. On a year of Microsoft incidents its accuracy reached up to 0.766.[^rcacopilot]
- **Our reading:** a suggested cause is a starting point for the discussion. It does not replace asking people what they saw.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^guide]: Etsy (n.d.). [Debriefing Facilitation Guide](https://github.com/etsy/DebriefingFacilitationGuide). Primary source, accessed 2026-12-27.

[^postmortem]: John Lunney, Sue Lueder (2017). [Postmortem Culture: Learning from Failure (Site Reliability Engineering, chapter 15)](https://sre.google/sre-book/postmortem-culture/). Field study or report, accessed 2026-12-27.

[^workbook]: Daniel Rogers, Murali Suriar, Sue Lueder, Pranjal Deo, Divya Sudhakar (2018). [Postmortem Culture: Learning from Failure (The Site Reliability Workbook, chapter 10)](https://sre.google/workbook/postmortem-culture/). Primary source, accessed 2026-12-27.

[^space-2025]: Dharun Anandayuvaraj, Tanmay Singla, Zain Hammadeh, Andreas Lund, Alexandra Holloway, James C. Davis (2025). [Learning From Software Failures: A Case Study at a National Space Research Center](https://arxiv.org/abs/2509.06301). Field study or report, accessed 2026-12-27.

[^rcacopilot]: Yinfang Chen, Huaibing Xie, Minghua Ma, Yu Kang, et al (2023). [Automatic Root Cause Analysis via Large Language Models for Cloud Incidents](https://arxiv.org/abs/2305.15778). Field study or report, accessed 2026-12-27.
