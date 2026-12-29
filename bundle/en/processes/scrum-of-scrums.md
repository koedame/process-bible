---
type: Process
title: Scrum of Scrums
description: A meeting in which one representative from each team coordinates the work between teams.
x-pb-id: scrum-of-scrums
x-pb-kind: practice
x-pb-layer: scaling
x-pb-origin:
  by: [Jeff Sutherland]
  year: 1996
  source: papers
x-pb-relations:
  - to: scrum
    type: used-with
    note: It adds a meeting across teams that each run Scrum.
  - to: scrum-at-scale
    type: part-of
    note: Scrum@Scale uses it as the basic unit of scaling.
  - to: daily-scrum
    type: confused-with
    note: The Daily Scrum is one team's meeting; this one is made of representatives of several teams.
x-pb-solves:
  - problem: cross-team-dependencies
    how: A meeting of team leaders coordinates the teams that work on one product line.
    evidence: origin
    source: papers
x-pb-does-not-solve:
  - problem: priorities-unaligned
    how: It coordinates how teams work together and does not order the backlog.
    evidence: reading
  - problem: late-integration
    how: A meeting can report that parts do not fit and cannot join them.
    evidence: reading
x-pb-fit:
  - when: { team-count: several }
    effect: fits
    why: A few teams can each send one person to a short meeting.
    evidence: reading
  - when: { team-count: many }
    effect: strains
    why: Many representatives do not fit a short meeting, so meetings have to be nested.
    evidence: reading
  - when: { team-count: one }
    effect: strains
    why: One team has no one to send.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The sources read for this page do not discuss AI.
  source: glossary
x-pb-sources:
  - key: papers
    title: "The Scrum Papers: Nut, Bolts, and Origins of an Agile Framework"
    author: Jeff Sutherland
    year: 2021
    url: http://jeffsutherland.org/scrum/scrumpapers.pdf
    kind: primary
    accessed: 2026-12-27
  - key: glossary
    title: Agile Glossary, Scrum of Scrums
    author: Agile Alliance
    year: n.d.
    url: https://agilealliance.org/glossary/scrum-of-scrums/
    kind: commentary
    accessed: 2026-12-27
  - key: guide
    title: The Official Scrum@Scale Guide (English source file in the official repository)
    author: [Jeff Sutherland, Scrum Inc.]
    year: 2022
    url: https://raw.githubusercontent.com/scrumatscale/official-guide/master/guide-us-english.tex
    kind: primary
    accessed: 2026-12-27
  - key: qa
    title: Nexus Guide for Scrum is Published
    author: Ben Linders
    year: 2015
    url: https://www.infoq.com/news/2015/09/nexus-guide-scrum-published/
    kind: commentary
    accessed: 2026-12-27
  - key: less-intro
    title: "LeSS framework introduction (a chapter of Large-Scale Scrum: More with LeSS)"
    author: [Craig Larman, Bas Vodde]
    year: n.d.
    url: https://less.works/less/framework/introduction
    kind: commentary
    accessed: 2026-12-27
  - key: verwijs-2023
    title: Do Agile Scaling Approaches Make A Difference? An Empirical Comparison of Team Effectiveness Across Popular Scaling Approaches
    author: [Christiaan Verwijs, Daniel Russo]
    year: 2023
    url: https://arxiv.org/abs/2310.06599
    kind: field
    accessed: 2026-12-27
x-pb-kit: scrum-of-scrums
x-pb-reviewed: 2026-12-27
---
A Scrum of Scrums is a meeting across teams, though the Scrum@Scale guide uses the name for a team of teams.[^guide] Each team sends one person, and they look at what one team's work needs from another.[^glossary] It is a practice added on top of Scrum and not a complete framework.[^verwijs-2023]

## At a glance

![Three teams on a time axis raise a dependency on a Tuesday: a daily Scrum of Scrums picks it up the next day, while a weekly one leaves it waiting until Monday](scrum-of-scrums.svg)

Time runs from left to right across one week and the Monday after it. Both arcs start when a team notices that it needs another team. The short arc ends at a daily cross-team meeting and the long arc at a weekly one. **Our reading:** the meeting's frequency sets how long a dependency can sit.

## What people mean by it

Two sources cited here use the name for different things. The Agile Alliance glossary describes a daily meeting of ambassadors.[^glossary] The Scrum@Scale guide describes a larger team made of several teams, which operates as if it were a Scrum Team.[^guide]

| What "we have a Scrum of Scrums" can mean | How to tell | What to expect |
|---|---|---|
| A meeting across teams | Each team names an ambassador to attend it | Reports on completions, next steps and impediments, with a focus on coordination[^glossary] |
| A team of teams, as in Scrum@Scale | It has a Scrum of Scrums Master and holds scaled versions of Scrum events | The teams are responsible together for a fully integrated set of increments every Sprint[^guide] |

**Our reading:** ask what the teams delivered together last Sprint, and who was accountable for it. The answer shows whether to expect a meeting or a unit with work of its own.

## Words used here

| Word | What it means here |
|---|---|
| Ambassador | The person a team sends to the meeting to speak for it.[^glossary] |
| Impediment | Something that blocks a team. Here the focus is on what takes coordination between teams.[^glossary] |
| Dependency | **Our reading:** work of one team that cannot go on or be finished without something from another. |
| Sprint | **Our reading:** Scrum's fixed period of work, one month or less, used here to look back and to check results. |

## Where it comes from

Sutherland describes it at IDX Systems, which hired him as senior vice president of engineering in 1996. The teams there worked as interlocking Scrums, and a Scrum of Scrums of the team leaders of each product line met weekly. The management Scrum met monthly.[^papers]

Later descriptions make it daily. The Agile Alliance glossary has each team's daily meeting end by naming an ambassador to a daily meeting of ambassadors.[^glossary]

## What it solves

- **Work that waits on another team.** The ambassadors report what was completed, what comes next and what blocks them.[^glossary]
- **Unclear boundaries between teams.** Fixes can include agreeing interfaces and negotiating who is responsible for what.[^glossary]
- **Size.** The glossary presents it as a way to scale Scrum to groups of more than a dozen people, split into teams of five to ten.[^glossary]

## What it does not solve

- **Quality of each team's Scrum.** Sutherland wrote that the most difficult problem at IDX was ensuring the quality of each team's Scrum process, particularly when the entire organization had to learn Scrum at once.[^papers]
- **Our reading:** it does not order the work. Without a shared Product Owner or a shared backlog, the meeting can settle how but not what first.
- **Our reading:** integrating the code is still work to do. The meeting only tells you that integration is needed.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A few teams with real dependencies | fits | **Our reading:** one short meeting reaches all of them. |
| Many teams | strains | **Our reading:** the meeting grows, so groups of groups are needed. |
| Teams with no shared work | strains | **Our reading:** there is nothing for representatives to settle. |
| Trouble that needs someone with authority | strains | **Our reading:** representatives can report it and not remove it. |

## Strengths and weaknesses

- **Strength:** it follows the format of a daily meeting the teams already know.[^glossary] **Our reading:** so it is small to add.
- **Weakness:** news passes through a representative.[^glossary] **Our reading:** that person may not have the detail, so those who do should talk directly.
- **Our reading:** it can be adopted without any change to who decides, so it may change little.

The guide to Scrum@Scale keeps the meeting at fifteen minutes or less and calls four or five teams the best size for one group.[^guide] A survey of 4,013 teams compared Scrum of Scrums, as its own category, with other approaches and found only negligible differences in team effectiveness.[^verwijs-2023]

## How it goes wrong

- **It reports and does not resolve.** A group in the LeSS authors' story tried Scrum of Scrums meetings, did not find them very effective and agreed to try an open space.[^less-intro]
- **Our reading:** only managers attend and the meeting turns into a progress report upward. The glossary allows technical contributors, Scrum Masters or managers as ambassadors.[^glossary]
- **Our reading:** the backlog of cross-team items grows and nobody has the authority to clear it.

## How to adopt it

**Our reading:** treat the meeting as a trial tied to dependencies you can name, and set it up in five steps.

1. List the dependencies the teams hit in the last two Sprints.
2. Invite one person from each team who works on those parts.
3. Meet after the teams' own daily meetings, for fifteen minutes.
4. Keep a short list of impediments and who will remove each.
5. After a month, check whether the waits got shorter, and stop or change the meeting if not.

## How it relates

[Scrum@Scale](scrum-at-scale.md) builds its structure from it and adds roles that can act on what it finds.[^guide] [Nexus](nexus.md) takes it into the Nexus Daily Scrum, as Schwaber explained.[^qa] [Large-Scale Scrum](large-scale-scrum.md) leaves teams to pick their own coordination. It is not the [Daily Scrum](daily-scrum.md), which belongs to one team.

## What changes with AI

The sources read for this page do not discuss artificial intelligence.[^glossary]

- **Our reading:** agents can list changes that touch another team's code. The meeting can then start from facts and spend its time on the decision.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^papers]: Jeff Sutherland (2021). [The Scrum Papers: Nut, Bolts, and Origins of an Agile Framework](http://jeffsutherland.org/scrum/scrumpapers.pdf). Primary source, accessed 2026-12-27.

[^glossary]: Agile Alliance (n.d.). [Agile Glossary, Scrum of Scrums](https://agilealliance.org/glossary/scrum-of-scrums/). Commentary, accessed 2026-12-27.

[^guide]: Jeff Sutherland, Scrum Inc (2022). [The Official Scrum@Scale Guide (English source file in the official repository)](https://raw.githubusercontent.com/scrumatscale/official-guide/master/guide-us-english.tex). Primary source, accessed 2026-12-27.

[^qa]: Ben Linders (2015). [Nexus Guide for Scrum is Published](https://www.infoq.com/news/2015/09/nexus-guide-scrum-published/). Commentary, accessed 2026-12-27.

[^less-intro]: Craig Larman, Bas Vodde (n.d.). [LeSS framework introduction (a chapter of Large-Scale Scrum: More with LeSS)](https://less.works/less/framework/introduction). Commentary, accessed 2026-12-27.

[^verwijs-2023]: Christiaan Verwijs, Daniel Russo (2023). [Do Agile Scaling Approaches Make A Difference? An Empirical Comparison of Team Effectiveness Across Popular Scaling Approaches](https://arxiv.org/abs/2310.06599). Field study or report, accessed 2026-12-27.
