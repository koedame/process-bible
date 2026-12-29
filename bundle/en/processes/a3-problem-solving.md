---
type: Process
title: A3 problem solving
description: Working a problem through on a single A3 sheet, from the current state and root cause to the actions and their check.
x-pb-id: a3-problem-solving
x-pb-kind: workflow
x-pb-layer: steering-improving
x-pb-aliases: [A3, A3 report, A3 thinking]
x-pb-origin:
  by: [Toyota]
  year: 1978
  source: smalley-a3
x-pb-relations:
  - to: pdca-pdsa-cycle
    type: implements
    note: The sheet's sections follow planning, doing, checking and acting.
  - to: toyota-production-system
    type: part-of
    note: A co-author of the book on A3 thinking says A3 became a standard format for planning and problem reports at Toyota.
x-pb-solves:
  - problem: no-regular-improvement
    how: A sheet gives a team a fixed path from the problem to experiments, a check and the next cycle.
    evidence: field
    source: meyer
x-pb-does-not-solve:
  - problem: team-overload
    how: In one project, referrals rose while the number of staff stayed the same, and there was not enough time for the volume.
    evidence: field
    source: meyer
x-pb-fit:
  - when: { work-type: maintenance-operations }
    effect: fits
    why: Recurring process problems can be written down with a current state and measured again.
    evidence: reading
  - when: { requirements: unknown }
    effect: strains
    why: The sheet starts from a gap between a current and a target state, which needs a target you can state.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: A co-author of the A3 book wrote in 2026 that the core thinking pattern has not changed, and that AI tools grounded in sound problem-solving logic and good examples can help people see gaps in their logic.
  source: smalley-ai
x-pb-sources:
  - key: smalley-a3
    title: "A3 (Art of Lean glossary)"
    author: Art Smalley
    year: 2026
    url: https://artoflean.com/reference/a3/
    kind: primary
    accessed: 2026-12-27
  - key: smalley-when
    title: "When to Write an A3 Report"
    author: Art Smalley
    year: 2011
    url: https://artoflean.com/articles/when-to-write-an-a3-report/
    kind: primary
    accessed: 2026-12-27
  - key: smalley-mistakes
    title: "Common Mistakes in A3 Report Writing"
    author: Art Smalley
    year: 2011
    url: https://artoflean.com/articles/common-mistakes-in-a3-report-writing/
    kind: primary
    accessed: 2026-12-27
  - key: smalley-qa
    title: "Does Everyone in Toyota Write A3 Reports for Problem Solving?"
    author: Art Smalley
    year: n.d.
    url: https://artoflean.com/gemba-coach/does-toyota-write-a3-reports-for-every-problem/
    kind: primary
    accessed: 2026-12-27
  - key: smalley-ai
    title: "The A3 Book That Was Too Small for an A3"
    author: Art Smalley
    year: 2026
    url: https://artoflean.com/articles/the-a3-book-that-was-too-small-for-an-a3/
    kind: primary
    accessed: 2026-12-27
  - key: sobek-smalley
    title: "Understanding A3 Thinking (bibliographic record)"
    author: [Durward K. Sobek II, Art Smalley]
    year: 2008
    url: https://api.crossref.org/works/10.4324/9781439814055
    kind: commentary
    accessed: 2026-12-27
  - key: jimmerson
    title: "A3 Problem Solving for Healthcare (bibliographic record)"
    author: Cindy Jimmerson
    year: 2007
    url: https://api.crossref.org/works/10.4324/9781482278576
    kind: commentary
    accessed: 2026-12-27
  - key: lovgren
    title: "Standardizing and optimizing workflows using digital tools (bachelor's thesis, Blekinge Institute of Technology)"
    author: [Lucas Lövgren, Tim Thomsen]
    year: 2022
    url: https://www.diva-portal.org/smash/get/diva2:1664237/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
  - key: meyer
    title: "A Lean Quality Improvement Initiative to Enhance Tobacco Use Treatment in a Cancer Hospital"
    author: [Colleen Meyer, Sara Mitra, Ellen Ruebush, Laurel Sisler, Kyle Wang, Adam O. Goldstein]
    year: 2020
    url: https://www.mdpi.com/1660-4601/17/6/2165
    kind: field
    accessed: 2026-12-27
  - key: lee-kuo
    title: "Toyota A3 Report: A Tool for Process Improvement in Healthcare (abstract)"
    author: [Te-Shu Lee, Mu-Hsing Kuo]
    year: 2009
    url: https://api.crossref.org/works/10.3233/978-1-58603-979-0-235
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: a3-problem-solving
x-pb-reviewed: 2026-12-27
---
A3 problem solving puts a problem and its handling on one sheet of A3 paper, from the current state to the delivery of a solution.[^lovgren] The layout varies with the problem.[^lovgren]

## At a glance

![Two tracks against time: a solution chosen first ends with no earlier measurement to compare with, while on an A3 sheet the current state is measured and root causes are found before countermeasures, and the result is checked against the same measure](a3-problem-solving.svg)

The figure is schematic. Its upper track is a mistake Smalley names, a solution chosen first, with no before and after for the check to compare.[^smalley-mistakes] The lower track follows the sheet: current state and goal, root causes, countermeasures, a check on the same measure and follow-up on the rest, with drafts revised along the way.[^smalley-a3] One thesis example puts planning on the left of the sheet and the do, check and act parts on the right.[^lovgren] Records of use beyond the method's proposers are thin: this page rests on one healthcare project, one student project and short articles by one co-author of the A3 book.[^meyer][^lovgren][^smalley-a3]

## Words used here

| Word | What it means here |
|---|---|
| Current condition | What happens now, as the author observed it, set down before any action is proposed. The page also calls it the current state.[^smalley-a3] |
| Countermeasure | An action in response to a root cause, followed by a check that it worked.[^smalley-a3] **Our reading:** elsewhere you might call it a fix or a solution. The word leaves room to try another if the check fails. |

## Where it comes from

Art Smalley, who worked for Toyota in Japan and co-wrote a book on A3 thinking, says headquarters at Toyota created today's A3 practice in the late 1970s as a tool for developing managers.[^smalley-a3] In 1978 a task force under Masao Nemoto set up a two-year management program, and the A3 format became its centerpiece.[^smalley-a3] Its roots were in the single-page reports of Toyota's quality circles.[^smalley-a3] Elsewhere Smalley says A3 reports grew out of the policy deployment, quality and PDCA movements of the early 1960s, so the year above marks the management program, not a first sheet.[^smalley-qa][^smalley-a3]

Two books published in 2008 brought A3 thinking to English readers: *Understanding A3 Thinking* by Durward Sobek and Smalley, and *Managing to Learn* by John Shook.[^smalley-a3][^sobek-smalley] This page did not read either book. A healthcare adaptation was published as a book in 2007.[^jimmerson]

## What it solves

- **Scattered reasoning.** The whole project must fit on one sheet, which forces the team to keep to the essentials.[^lovgren]
- **Unclear method.** A healthcare project used a nine-step A3 to take work from reason for action to experiments and outcomes.[^meyer]
- **Unfamiliar ground.** The thesis says it is useful when the team lacks knowledge in the field and needs its thinking laid out.[^lovgren]

## What it does not solve

- **Lack of capacity.** In the cancer hospital project, referrals rose and two staff had too little time to take on larger increases.[^meyer]
- **Sustaining the gain.** The authors say gains at 90 days were limited by the clinical time the two specialists had, and that larger changes would be needed to sustain long-term improvement.[^meyer]
- **Our reading:** the sheet does not find the root cause; people who know the work do.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A harder or recurring problem, a safety issue or a major breakdown | fits | Smalley says these are the kinds that get an A3 report at Toyota.[^smalley-qa] |
| An easy problem that observation and asking why can solve | strains | Smalley says such problems probably will not get a report every time, because the return does not warrant the effort.[^smalley-when] |
| A recurring process problem with a number to watch | fits | **Our reading:** the before and after can be compared. |
| A goal that cannot yet be stated | strains | **Our reading:** there is no gap to analyze. |
| No time to run experiments | strains | The hospital team left some root causes unaddressed for lack of time and resources.[^meyer] |

## Strengths and weaknesses

A cancer hospital team ran a 12-month project with A3. New patient referrals rose from a mean of 10 to 24 a month, and counseling sessions from 74 to 84.[^meyer] The authors say the results may not generalize, and the team also had a Lean coach.[^meyer] **Our reading:** there was no control group. Counseling varied, with a large rise only at the 60-day follow-up.[^meyer]

A 2009 abstract calls A3 useful for healthcare, but it rests on a hypothetical case.[^lee-kuo] **Our reading:** treat claims of effect as weakly supported.

- **Our reading:** a colleague can read the whole argument in a few minutes and challenge it.
- **Our reading:** a tidy sheet can also hide thin evidence.

## How it goes wrong

Smalley listed common mistakes from his own observation, among them these.[^smalley-mistakes]

- **An answer in search of a problem.** The solution is chosen first.[^smalley-mistakes][^smalley-a3]
- **Too large a start.** A first assignment has too wide a scope.[^smalley-mistakes]
- **All text.** The sheet does not show the process or situation.[^smalley-mistakes]
- **Shallow analysis.** It does not reach cause and effect.[^smalley-mistakes]
- **A goal that is really an action.** Fuzzy goals cannot be checked.[^smalley-mistakes][^smalley-a3]
- **No comparison.** The check lacks a relevant before and after.[^smalley-mistakes]

## How to adopt it

1. Write the background, the current condition and the problem.[^smalley-a3] Show the current condition with sketches, charts or process maps.[^smalley-a3]
2. Set a goal that can be checked, then analyze root causes.[^smalley-a3]
3. Write countermeasures and an implementation plan, saying who does what by when.[^smalley-a3]
4. Discuss drafts with a manager or mentor, who asks questions and does not hand out answers.[^smalley-a3] Expect several revisions.[^smalley-a3]
5. Compare before and after on the same measure, standardize what worked and follow up on the rest.[^smalley-a3]

## How it relates

It is a written form of the [PDCA cycle](pdca-pdsa-cycle.md) from the [Toyota Production System](toyota-production-system.md).

## What changes with AI

In 2026 Smalley wrote that the core pattern of A3 thinking has not changed.[^smalley-ai] He says AI-assisted tools grounded in sound problem-solving logic and good examples can help people see gaps in their logic, but do not replace judgment, coaching or going to see the actual situation.[^smalley-ai]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^smalley-a3]: Art Smalley (2026). [A3 (Art of Lean glossary)](https://artoflean.com/reference/a3/). Primary source, accessed 2026-12-27.

[^smalley-when]: Art Smalley (2011). [When to Write an A3 Report](https://artoflean.com/articles/when-to-write-an-a3-report/). Primary source, accessed 2026-12-27.

[^smalley-mistakes]: Art Smalley (2011). [Common Mistakes in A3 Report Writing](https://artoflean.com/articles/common-mistakes-in-a3-report-writing/). Primary source, accessed 2026-12-27.

[^smalley-qa]: Art Smalley (n.d.). [Does Everyone in Toyota Write A3 Reports for Problem Solving?](https://artoflean.com/gemba-coach/does-toyota-write-a3-reports-for-every-problem/). Primary source, accessed 2026-12-27.

[^smalley-ai]: Art Smalley (2026). [The A3 Book That Was Too Small for an A3](https://artoflean.com/articles/the-a3-book-that-was-too-small-for-an-a3/). Primary source, accessed 2026-12-27.

[^sobek-smalley]: Durward K. Sobek II, Art Smalley (2008). [Understanding A3 Thinking (bibliographic record)](https://api.crossref.org/works/10.4324/9781439814055). Commentary, accessed 2026-12-27.

[^jimmerson]: Cindy Jimmerson (2007). [A3 Problem Solving for Healthcare (bibliographic record)](https://api.crossref.org/works/10.4324/9781482278576). Commentary, accessed 2026-12-27.

[^lovgren]: Lucas Lövgren, Tim Thomsen (2022). [Standardizing and optimizing workflows using digital tools (bachelor's thesis, Blekinge Institute of Technology)](https://www.diva-portal.org/smash/get/diva2:1664237/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^meyer]: Colleen Meyer, Sara Mitra, Ellen Ruebush, Laurel Sisler, Kyle Wang, Adam O. Goldstein (2020). [A Lean Quality Improvement Initiative to Enhance Tobacco Use Treatment in a Cancer Hospital](https://www.mdpi.com/1660-4601/17/6/2165). Field study or report, accessed 2026-12-27.

[^lee-kuo]: Te-Shu Lee, Mu-Hsing Kuo (2009). [Toyota A3 Report: A Tool for Process Improvement in Healthcare (abstract)](https://api.crossref.org/works/10.3233/978-1-58603-979-0-235). Commentary, accessed 2026-12-27.
