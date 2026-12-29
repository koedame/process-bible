---
type: Process
title: Hoshin Kanri
description: A yearly cycle that turns a few long-term objectives into plans at each level, agrees them both ways, and reviews them often.
x-pb-id: hoshin-kanri
x-pb-kind: management-cycle
x-pb-layer: steering-improving
x-pb-aliases: [Hoshin planning, policy deployment]
x-pb-origin:
  by: [Japanese companies using total quality control]
  year: 1968
  source: pavlickova
x-pb-relations:
  - to: pdca-pdsa-cycle
    type: used-with
    note: Plans at each level are run and reviewed with the Plan-Do-Check-Act cycle.
x-pb-solves:
  - problem: priorities-unaligned
    how: Objectives are broken down level by level and discussed up, down and sideways until they agree.
    evidence: field
    source: pavlickova
  - problem: goals-disconnected-from-features
    how: Strategic objectives are integrated with daily management.
    evidence: field
    source: tennant
x-pb-does-not-solve:
  - problem: no-regular-improvement
    how: The reviews do not run themselves; one company struggled to keep the practice when review meetings were neglected.
    evidence: field
    source: pavlickova
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: Agreement across levels and departments is what the back-and-forth is for.
    evidence: reading
  - when: { team-count: one }
    effect: strains
    why: A thesis on three Swedish subsidiaries suggests a small company may get the effect informally.
    evidence: field
    source: alic
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page report no change to the method because of AI.
  source: pavlickova
x-pb-sources:
  - key: akao
    title: "TQM and Hoshin Kanri (chapter record, Productivity Press)"
    author: [Yoji Akao, Greg Watson]
    year: 2020
    url: https://api.crossref.org/works/10.4324/9780367554255-1
    kind: primary
    accessed: 2026-12-27
  - key: pavlickova
    title: "Hoshin Kanri Process: A Review and Bibliometric Analysis on the Connection of Theory and Practice"
    author: [Marcela Pavlíčková, Andrea Mojžišová, Jana Pócsová]
    year: 2022
    url: https://www.mdpi.com/2227-9717/10/9/1854
    kind: field
    accessed: 2026-12-27
  - key: tennant
    title: "Hoshin Kanri: a tool for strategic policy deployment (abstract)"
    author: [C. Tennant, P. A. B. Roberts]
    year: 2001
    url: https://api.crossref.org/works/10.1002/kpm.121
    kind: field
    accessed: 2026-12-27
  - key: alic
    title: "Hoshin Kanri, the Japanese way of piloting (master's thesis, Jönköping University)"
    author: [Adina Alic, Johan Ideskog]
    year: 2016
    url: https://www.diva-portal.org/smash/get/diva2:930907/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: hoshin-kanri
x-pb-reviewed: 2026-12-27
---
Hoshin Kanri, often called policy deployment, sets direction with a few objectives and works them down through an organization.[^pavlickova] Each level discusses them with the next before they are fixed, an exchange usually called catchball.[^pavlickova]

## At a glance

![A year on a time axis with objectives handed down from the vision to annual, department and individual plans, answered back up, then checked monthly and reviewed at year end, with an arrow on to the next plan](hoshin-kanri.svg)

The figure is schematic. It follows a six-level version found in the literature: a five-year vision, an annual plan, deployment, implementation, a monthly review and an annual review.[^pavlickova] Catchball is drawn as arrows both down and up.[^pavlickova]

## Words used here

| Word | What it means here |
|---|---|
| Catchball | Discussion and feedback about goals and the means to reach them, passed up, down and sideways through the organization.[^pavlickova] **Our reading:** it is more than handing targets down and collecting agreement. |
| Deployment | Working the objectives out into plans across and down the organization.[^pavlickova] **Our reading:** software teams use the word for releasing code, which is not meant here. |
| X-matrix | A chart that correlates targets with actions.[^pavlickova] |
| Daily management | **Our reading:** the routine running of each area, into which the agreed targets and action plans have to fit. |

## Where it comes from

A review says Hoshin Kanri began in Japan between 1950 and 1960 and spread after 1970, reaching Western organizations after 1980.[^pavlickova] It says a 1968 report by Bridgestone Tire on planning methods of Deming Prize winners gave the practice its name, within total quality control.[^pavlickova] Yoji Akao wrote on it, and his work appeared in English in 1991.[^pavlickova] A later chapter by Akao and Greg Watson on the subject exists, and was not read for this page.[^akao]

## What it solves

- **Plans that do not connect.** Targets and action plans agreed through catchball are built into daily work.[^pavlickova]
- **Departments pulling apart.** Horizontal catchball has managers compare draft plans and find gaps and conflicts.[^pavlickova]
- **Strategy apart from operations.** A study at a large UK engineering company found it joined strategic objectives with daily management and ran planning alongside execution.[^tennant]

## What it does not solve

- **Keeping itself alive.** In one reported case, review meetings were neglected and responsibility became unclear after a change of general manager.[^pavlickova]
- **Too many goals.** Another company formulated many goals, which the review calls a big problem for sustaining the method.[^pavlickova]
- **Our reading:** it does not tell you whether the chosen objectives are the right ones.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many departments share a few goals | fits | **Our reading:** the back-and-forth finds conflicts early. |
| A small company on one site | strains | A thesis supposes, from one subsidiary with fewer than 10 employees, that informal talk may give catchball's effect; an expert it consulted put this down to informality more than size.[^alic] |
| A subsidiary whose objectives come from headquarters | strains | In one studied company the lower levels could not influence the objectives.[^alic] |
| Time is scarce | strains | In one case, catchball across nine processes with 700 managers lasting 12 months was very demanding.[^pavlickova] |

## Strengths and weaknesses

A review of journal articles found 42 companies in 26 studies.[^pavlickova] One of them had saved millions of pounds and improved its supplier status, then struggled to keep the practice.[^pavlickova] As limits of their review, the authors say the results presented were not very visible, that implementation can often be subjective, and that companies do not publish all their practices.[^pavlickova] A UK study reported benefits for the company it studied, in one adapted version.[^tennant]

- **Our reading:** goals get tested against capacity before they are fixed.
- **Our reading:** it costs meeting time, so budget for that.

## How it goes wrong

- **Orders without catchball.** In one studied subsidiary, headquarters set the objectives without any influence from the lower levels.[^alic]
- **No reviews.** A thesis, citing Kesterson, says review at least monthly is key to keeping work on the annual plan.[^alic]
- **Matrix as the method.** A review says the literature has not discussed it much, but practitioners consider the X-matrix the main tool for catchball.[^pavlickova] **Our reading:** filling it in is not the same as agreeing.
- **Our reading:** every objective is kept from last year and none is dropped.

## How to adopt it

1. Write the long-term vision, then pick a few annual objectives.[^pavlickova]
2. Pass them down with draft plans, and collect the answers back up and across.[^pavlickova]
3. Set targets and action plans once agreed.[^pavlickova]
4. Review progress at least monthly.[^alic]
5. Review the year, and use what you learned to choose the next year's objectives.[^pavlickova]

## How it relates

A review describes it as developed in Japan as a form of Management by Objectives.[^pavlickova] It uses the [PDCA cycle](pdca-pdsa-cycle.md). [OKR](okr.md) also links goals across levels; a team choosing between them should compare how often each is reviewed.

## What changes with AI

**Our reading:** a model can draft a matrix of objectives and actions, but agreement in catchball comes from the people who must do the work.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^akao]: Yoji Akao, Greg Watson (2020). [TQM and Hoshin Kanri (chapter record, Productivity Press)](https://api.crossref.org/works/10.4324/9780367554255-1). Primary source, accessed 2026-12-27.

[^pavlickova]: Marcela Pavlíčková, Andrea Mojžišová, Jana Pócsová (2022). [Hoshin Kanri Process: A Review and Bibliometric Analysis on the Connection of Theory and Practice](https://www.mdpi.com/2227-9717/10/9/1854). Field study or report, accessed 2026-12-27.

[^tennant]: C. Tennant, P. A. B. Roberts (2001). [Hoshin Kanri: a tool for strategic policy deployment (abstract)](https://api.crossref.org/works/10.1002/kpm.121). Field study or report, accessed 2026-12-27.

[^alic]: Adina Alic, Johan Ideskog (2016). [Hoshin Kanri, the Japanese way of piloting (master's thesis, Jönköping University)](https://www.diva-portal.org/smash/get/diva2:930907/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.
