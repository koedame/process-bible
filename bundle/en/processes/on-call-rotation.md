---
type: Process
title: On-call rotation
description: A schedule in which engineers take turns answering production alerts within an agreed time, with limits on how much each one carries.
x-pb-id: on-call-rotation
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-aliases: [On-call]
x-pb-origin:
  by: [Operations practitioners (no single author established)]
  year: 2015
  source: oncall
x-pb-relations:
  - to: site-reliability-engineering
    type: part-of
    note: Google's SRE book describes on-call as part of an SRE team's work, within limits on operations time.
  - to: incident-command-system-for-software-incidents
    type: used-with
    note: The person who declares an incident typically takes command.
x-pb-solves:
  - problem: unplanned-work-interrupts
    how: The people on shift take the alerts, so that others can keep to planned work.
    evidence: reading
  - problem: pace-unsustainable
    how: Google caps on-call time and incidents per shift and compensates out-of-hours work.
    evidence: field
    source: oncall
x-pb-does-not-solve:
  - problem: manual-chores-crowd-out-work
    how: It shares the load and does not remove its causes; a noisy system stays noisy.
    evidence: reading
  - problem: failures-repeat
    how: Answering a page restores service and does not by itself change what failed.
    evidence: reading
x-pb-fit:
  - when: { work-type: ongoing-product }
    effect: fits
    why: A live service needs someone to answer outside planned work.
    evidence: reading
  - when: { team-count: one }
    effect: strains
    why: Google's minimum for round-the-clock cover from one site, with a primary and a secondary, is eight engineers.
    evidence: field
    source: oncall
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: A rotation needs people who stay with the service after delivery.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: Research at Microsoft describes an on-call system that gathers diagnostics and uses a language model to suggest a root cause category.
  source: rcacopilot
x-pb-sources:
  - key: oncall
    title: "Being On-Call (Site Reliability Engineering, chapter 11)"
    author: [Andrea Spadaccini]
    year: 2017
    url: https://sre.google/sre-book/being-on-call/
    kind: field
    accessed: 2026-12-27
  - key: workbook
    title: "On-Call (The Site Reliability Workbook, chapter 8)"
    author: [Ollie Cook, Sara Smollett, Andrea Spadaccini, Cara Donnelly, Jian Ma, Garrett Plasky]
    year: 2018
    url: https://sre.google/workbook/on-call/
    kind: primary
    accessed: 2026-12-27
  - key: rcacopilot
    title: Automatic Root Cause Analysis via Large Language Models for Cloud Incidents
    author: [Yinfang Chen, Huaibing Xie, Minghua Ma, Yu Kang, et al.]
    year: 2023
    url: https://arxiv.org/abs/2305.15778
    kind: field
    accessed: 2026-12-27
x-pb-kit: on-call-rotation
x-pb-reviewed: 2026-12-27
---
An on-call engineer is available to act on production systems within minutes, by a response time that the team and the business agreed. A rotation passes that duty around. Google's typical response times are 5 minutes for user-facing services and 30 minutes for less urgent ones.[^oncall]

## At a glance

![Eight weeks of two rotations with a primary and a secondary each week. With eight people each is on shift one week in four. With four people each is on shift one week in two, over the limit of a quarter](on-call-rotation.svg)

Time runs from left to right over eight weeks, one row for each person. Each week one person is the primary, who takes the pages, and one is the secondary, whose duties vary by team.[^oncall] An arrow marks each handoff of the primary. Google's chapter asks that on-call take no more than a quarter of an engineer's time, which with week-long shifts at one site needs at least eight people.[^oncall] The letters stand for people.

## Words used here

| Word | What it means here |
|---|---|
| Page | **Our reading:** an alert that calls the person on duty to act now. The word comes from pagers. |
| Primary | The person who takes the pages that week.[^oncall] |
| Secondary | The second person on shift, whose duties vary by team.[^oncall] |
| Shift | **Our reading:** the stretch of time for which one person holds a duty. This page uses week-long and 12-hour shifts. |

## Where it comes from

No single originator is established by the sources cited here. The dated account this page starts from is the chapter "Being On-Call" in Google's SRE book, published in 2017. A footnote says an earlier version appeared as an article in October 2015, and this page dates the account to that year.[^oncall]

That chapter sets balance as the aim: at least half of SRE time goes to engineering, no more than a quarter to on-call, and up to a quarter to other operations work.[^oncall]

## What it solves

- **Alerts that find nobody.** A named person must answer within the agreed time.[^oncall]
- **Burnout from unlimited pages.** Google's chapter counts about six hours of work for an average incident, so it allows at most two incidents in a 12-hour shift.[^oncall]
- **Too few people.** With a primary and a secondary, week-long shifts and the quarter-time limit, a single site needs at least eight engineers. Each then serves one week a month.[^oncall]

## What it does not solve

- **Noisy monitoring.** Google's chapter names wrongly configured monitoring as a common cause of overload.[^oncall] Passing the pager around leaves those alerts as they are; they have to be changed.
- **Our reading:** it does not decide who leads a large outage. That needs incident roles.
- **Our reading:** the cause of each page remains until someone fixes it.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A live service with users | fits | **Our reading:** failures arrive outside planned hours. |
| One small team | strains | Google's minimum for single-site round-the-clock cover, with a primary and a secondary, is eight.[^oncall] |
| Delivery ends the engagement | strains | **Our reading:** nobody stays to take the pager. |

## Strengths and weaknesses

- **Strength:** shared duty exposes each engineer to production. Google's chapter says a team should be sized so that every engineer is on call at least once or twice a quarter.[^oncall]
- **Weakness:** night work harms health. When a service has enough work to justify growing a single-site team, Google's chapter prefers adding a second site. A follow-the-sun rotation can then avoid night shifts, at the cost of more communication and coordination.[^oncall]
- **Weakness:** stress affects judgment. The chapter describes engineers falling back on habits and confirmation bias, and lists clear escalation paths and written procedures as help.[^oncall]

## How it goes wrong

- **Overload.** Google treats it as something to measure, for example by incidents per shift.[^oncall] The workbook's hypothetical example is a team that had regularly received five paging incidents per shift for a year, against a budget of two.[^workbook]
- **Alerts nobody can act on.** Google asks for alerts to be actionable, and aims at about one alert per incident.[^oncall]
- **Too little practice.** A very quiet rotation leaves people unready. The chapter suggests exercises such as "Wheel of Misfortune".[^oncall]

## How to adopt it

Steps 2 to 5 follow Google's book and workbook. **Our reading:** step 1 is the place to start.

1. Agree on the response time and on which alerts may page.
2. Name a primary and a secondary for each shift, with a written escalation path.[^oncall]
3. Count pages per shift and set a limit.[^oncall]
4. Agree on how out-of-hours work is paid or given back as time off.[^oncall]
5. Have new members shadow experienced ones before they join the rotation, as one team in the workbook did.[^workbook]

## How it relates

It sits inside [Site Reliability Engineering](site-reliability-engineering.md), whose cap on operations work limits it.[^oncall] An incident found by a page may be run with the [Incident Command System for software incidents](incident-command-system-for-software-incidents.md). The review afterwards is the [blameless postmortem](blameless-postmortem.md).

## What changes with AI

- One paper presents RCACopilot, an on-call system that matches an incident to a handler, gathers runtime diagnostics and predicts a root cause category with an explanation. Its authors say the collection part had been in use at Microsoft for over four years; the accuracy figure comes from their evaluation on past incidents.[^rcacopilot]
- **Our reading:** faster diagnosis can shorten a page, while the person paged still decides what to change.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^oncall]: Andrea Spadaccini (2017). [Being On-Call (Site Reliability Engineering, chapter 11)](https://sre.google/sre-book/being-on-call/). Field study or report, accessed 2026-12-27.

[^workbook]: Ollie Cook, Sara Smollett, Andrea Spadaccini, Cara Donnelly, Jian Ma, Garrett Plasky (2018). [On-Call (The Site Reliability Workbook, chapter 8)](https://sre.google/workbook/on-call/). Primary source, accessed 2026-12-27.

[^rcacopilot]: Yinfang Chen, Huaibing Xie, Minghua Ma, Yu Kang, et al (2023). [Automatic Root Cause Analysis via Large Language Models for Cloud Incidents](https://arxiv.org/abs/2305.15778). Field study or report, accessed 2026-12-27.
