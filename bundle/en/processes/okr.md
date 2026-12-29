---
type: Process
title: OKR
description: A goal cycle in which teams state objectives, give each a few measurable key results, and check and grade them at set times.
x-pb-id: okr
x-pb-kind: management-cycle
x-pb-layer: steering-improving
x-pb-aliases: [Objectives and Key Results]
x-pb-origin:
  by: [Andy Grove, John Doerr]
  year: 1975
  source: butler-2023
x-pb-relations:
  - to: hoshin-kanri
    type: alternative-to
    note: Both pass goals down an organization and review them on a cycle.
x-pb-solves:
  - problem: priorities-unaligned
    how: Objectives are published to everyone, and the objectives of a team should connect to at least one objective of the organization.
    evidence: field
    source: rework
  - problem: goals-disconnected-from-features
    how: Each key result is meant to state a measurable outcome, not an activity.
    evidence: field
    source: rework
x-pb-does-not-solve:
  - problem: scope-priority-fights
    how: Some study respondents felt leaders could change priorities at will, which made alignment seem futile.
    evidence: field
    source: butler-2023
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: Published objectives let teams see what others are working on.
    evidence: field
    source: rework
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Routine work has few outcomes that change from one quarter to the next.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources cited here do not describe how AI changes OKR.
  source: rework
x-pb-sources:
  - key: rework
    title: Set goals with OKRs
    author: [The re:Work Editorial Team]
    year: 2016
    url: https://rework.withgoogle.com/intl/en/guides/set-goals-with-okrs
    kind: field
    accessed: 2026-12-27
  - key: faq
    title: What is an OKR? Definition and examples
    author: [Ryan Panchadsaram]
    year: n.d.
    url: https://www.whatmatters.com/faqs/okr-meaning-definition-example
    kind: primary
    accessed: 2026-12-27
  - key: butler-2023
    title: "Objectives and Key Results in Software Teams: Challenges, Opportunities and Impact on Development"
    author: [Jenna Butler, Thomas Zimmermann, Christian Bird]
    year: 2023
    url: https://arxiv.org/abs/2311.00236
    kind: field
    accessed: 2026-12-27
x-pb-kit: okr
x-pb-reviewed: 2026-12-27
---
OKR stands for Objectives and Key Results. An objective says what is to be achieved, and a few measurable key results show how far the team has got.[^faq]

## At a glance

![OKR on a time axis: objectives are set at the start of a quarter, checked during it, and graded at its end, and what the grades teach moves into the next quarter](okr.svg)

Time runs from left to right across one quarter and the start of the next. The long arc joins the day the objectives are set to the day they are graded. The short arcs are check-ins during the quarter, and the squared arrow carries what was learned into the next set of objectives.[^rework] A quarter is typical,[^faq] and Google also sets annual objectives.[^rework]

## Words used here

| Word | What it means here |
|---|---|
| Outcomes | The results or impact of work. A key result names one, not the activity that was meant to produce it.[^rework] |
| Grade | A score given to each key result at the end of the cycle. At Google it usually runs from 0.0 to 1.0.[^rework] **Our reading:** it rates the result, not a person. |
| Check-ins | **Our reading:** short looks at progress during the quarter, before the final grade, while a team can still change course. |
| Stretch goals | Goals set just beyond what seems possible, so that reaching most of one can count as success.[^rework] |

## Where it comes from

Andy Grove developed the approach at Intel from Management by Objectives, calling it iMBOs at first. The approach was in use across the company when John Doerr joined Intel in 1975, and Doerr later popularized it under the name OKR.[^butler-2023][^faq] The year 1975 given for the origin is therefore the latest it can have started, not the year it was invented.

Accounts differ on when Doerr brought it to Google. A What Matters article says 1999, and a Google re:Work guide says early 2000.[^faq][^rework] Google sets annual and quarterly OKRs, according to that guide.[^rework]

## What it solves

- **Teams pulling in different directions.** OKRs are public to everyone, and the objectives of a team should connect to at least one of the organization's.[^rework]
- **Activity mistaken for progress.** Key results describe outcomes. Words such as "consult" or "analyze" signal that an activity was written down instead.[^rework]
- **Goals that are never looked at again.** A review at set times grades each key result and feeds the next cycle.[^rework]

## What it does not solve

- **Shifting priorities from above.** In a study of one large software company, some respondents felt that leaders could change a priority at will, which made alignment seem futile.[^butler-2023]
- **Missing data.** Data access and data pipelines were among the main challenges reported in that study.[^butler-2023]
- **Our reading:** it does not choose the work. Two teams can write measurable key results for objectives that do not matter.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many teams that depend on each other | fits | Public objectives show what other teams are working on.[^rework] |
| Routine operations | strains | **Our reading:** a quarterly objective has little to say about keeping a service running. |
| Managers cannot turn goals into team measures | strains | More than half of surveyed managers reported not being very effective at this.[^butler-2023] |

## Strengths and weaknesses

- **Strength:** the grades are meant to inform the next cycle, and they are not the same as an employee evaluation.[^rework]
- **Weakness:** stretch goals are easy to misread. The guide puts the sweet spot at a grade of 60% to 70% and lists unclear messaging about this as a trap.[^rework]
- **Our reading:** writing good key results takes practice. Teams that start by grading people on them will set easy ones.

A survey of 512 engineers and program managers found that teams reporting higher OKR maturity also reported more experimentation and rapid iteration. This is a correlation inside one company, and it does not show that OKR causes either.[^butler-2023]

## How it goes wrong

- **Sandbagging.** Teams set objectives they can meet without using all their capacity.[^rework]
- **Business as usual.** The list repeats work that would happen anyway.[^rework]
- **Task lists.** The guide warns that OKRs are not a shared to-do list.[^rework]
- **Goal setting treated as easy.** In the study, creating and setting OKRs was by far the most reported challenge.[^butler-2023]

## How to adopt it

1. Write three to five objectives for the quarter, with about three key results each.[^rework]
2. Publish them where every team can read them.[^rework]
3. Connect the objectives of each team to at least one of the organization's.[^rework]
4. Check progress during the quarter and abandon objectives that are clearly not going to happen.[^rework]
5. Grade at the end and use low grades as data, not as blame.[^rework]

## How it relates

OKR is a descendant of Management by Objectives: What Matters says Grove built his version on that basis.[^faq] The same account lists quarterly rather than annual cycles, and separation from pay, as changes Grove made.[^faq]

## What changes with AI

- Neither the re:Work guide nor the What Matters article discusses AI.[^rework][^faq]
- **Our reading:** when agents make output cheap, counting delivered items says even less, so key results should measure the effect on users.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^rework]: The re:Work Editorial Team (2016). [Set goals with OKRs](https://rework.withgoogle.com/intl/en/guides/set-goals-with-okrs). Field study or report, accessed 2026-12-27.

[^faq]: Ryan Panchadsaram (n.d.). [What is an OKR? Definition and examples](https://www.whatmatters.com/faqs/okr-meaning-definition-example). Primary source, accessed 2026-12-27.

[^butler-2023]: Jenna Butler, Thomas Zimmermann, Christian Bird (2023). [Objectives and Key Results in Software Teams: Challenges, Opportunities and Impact on Development](https://arxiv.org/abs/2311.00236). Field study or report, accessed 2026-12-27.
