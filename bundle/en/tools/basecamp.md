---
type: Tool
title: Basecamp communication cycle
description: Project spaces with to-dos, message boards, card tables, hill charts and scheduled questions, shaped by how 37signals works.
x-pb-id: basecamp
x-pb-implements: [shape-up]
x-pb-sources:
  - key: features
    title: "Basecamp features"
    author: [37signals]
    year: 2026
    url: https://basecamp.com/features
    kind: primary
    accessed: 2026-12-27
  - key: how-we-communicate
    title: "The 37signals Guide to Internal Communication"
    author: [37signals]
    year: 2026
    url: https://basecamp.com/guides/how-we-communicate
    kind: primary
    accessed: 2026-12-27
  - key: how-we-work
    title: "How we work"
    author: [37signals]
    year: 2026
    url: https://5.basecamp-help.com/article/1064-how-we-work
    kind: primary
    accessed: 2026-12-27
  - key: card-tables
    title: "Card Tables"
    author: [37signals]
    year: 2026
    url: https://5.basecamp-help.com/article/1063-card-tables
    kind: primary
    accessed: 2026-12-27
  - key: hill-chart
    title: "Tracking work on the Hill Chart"
    author: [37signals]
    year: 2026
    url: https://5.basecamp-help.com/article/1066-tracking-work-on-the-hill-chart
    kind: primary
    accessed: 2026-12-27
  - key: check-ins
    title: "Automatic Check-Ins"
    author: [37signals]
    year: 2026
    url: https://5.basecamp-help.com/article/1051-automatic-check-ins
    kind: primary
    accessed: 2026-12-27
  - key: su-implement
    title: "How to Implement Shape Up in Basecamp"
    author: [Ryan Singer]
    year: 2019
    url: https://basecamp.com/shapeup/4.0-appendix-01
    kind: primary
    accessed: 2026-12-27
  - key: su-bet
    title: "The Betting Table"
    author: [Ryan Singer]
    year: 2019
    url: https://basecamp.com/shapeup/2.2-chapter-08
    kind: primary
    accessed: 2026-12-27
  - key: su-small
    title: "Adjust to Your Size"
    author: [Ryan Singer]
    year: 2019
    url: https://basecamp.com/shapeup/4.1-appendix-02
    kind: primary
    accessed: 2026-12-27
x-pb-reviewed: 2026-12-27
---

Basecamp is 37signals' project tool: each project has its own page with tools such as to-dos, message boards, chat, a calendar and card tables.[^features] This page covers the working rhythm the vendor builds around them. Pages were read on 27 December 2026; the help articles showed update dates from September to December 2026. Basecamp's site names Basecamp and 37signals as trademarks.[^features]

## What it implements

37signals built the tool to carry out [Shape Up](../processes/shape-up.md), and the book's appendix shows the mapping.[^su-implement]

| Shape Up part | In Basecamp |
|---|---|
| shaping | a separate group space, with pitches posted as messages[^su-implement] |
| cycle project | one Basecamp project for each, with a kickoff message[^su-implement] |
| scope | one to-do list for each scope[^su-implement] |
| progress | each scope's list tracked on a Hill Chart[^su-implement] |

The book is older than Basecamp 5, so some of its names for screens and spaces may differ today.[^su-implement][^how-we-work]

- On a Hill Chart, people drag a dot for each tracked list from unknown to known to done, and each update is saved to the history.[^hill-chart]
- Automatic Check-ins send a recurring question daily, weekly or monthly and collect the answers in one place.[^check-ins]
- Card Tables are the vendor's version of a Kanban board, for work that moves through stages.[^card-tables]
- A project can show a Needle, which answers whether the project is on track.[^how-we-work]

37signals' own rhythm joins these. It asks daily what each person worked on and on Mondays what they will work on that week. Team leads write a Kickoff and a Heartbeat for each six-week cycle.[^how-we-communicate]

## Where it bends the process

- Hill Chart tracking is a setting on each to-do list, and the positions are set by people, not calculated.[^hill-chart]
- **Our reading:** Basecamp records the cycle but does not enforce it. The pages read here describe no setting for appetite, the betting table or the circuit breaker, so those remain team agreements.[^su-implement][^su-bet]
- **Our reading:** the Shape Up book rejects backlogs, yet to-do lists and card tables can hold one. A team following the book has to decline to keep it there.[^su-bet][^card-tables]
- New card tables start with columns such as Triage, In Progress and Done, which a team can change.[^card-tables]
- **Our reading:** the card table help page describes no work-in-progress limit, so a [Kanban Method](../processes/kanban-method.md) team should expect to hold limits by hand.[^card-tables]
- **Our reading:** [Scrum](../processes/scrum.md) strains here. The pages read here describe no Sprint object, story points or velocity, and 37signals writes that two weeks is too short for its own cycles.[^su-bet][^how-we-work]
- **Our reading:** written check-ins replace the standup meeting only if people answer and others read. 37signals makes answering company policy.[^how-we-work][^check-ins]

## What the vendor recommends

- Keep discussion attached to the thing discussed, and use a separate project for each piece of work.[^how-we-communicate]
- Prefer writing, and treat meetings as the last resort.[^how-we-communicate]
- Run six-week cycles with a two-week cool-down.[^how-we-work][^su-bet]
- Use to-dos for work that is either done or not done, and a card table for work that goes through stages.[^how-we-work]
- A team of two or three can drop the cycles, cool-downs, pitches and betting table, while still deciding how much time each piece of work is worth.[^su-small]

To start, add the tools a project needs from the **+** button on its page.[^features][^card-tables] For a hill chart, open a to-do list's options menu (•••) and choose **Track this on the Hill Chart**.[^hill-chart] For a recurring question, use **+ New Question** in Automatic Check-ins.[^check-ins] Project templates can hold a repeatable cycle project.[^how-we-work]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^features]: 37signals (2026). [Basecamp features](https://basecamp.com/features). Primary source, accessed 2026-12-27.

[^how-we-communicate]: 37signals (2026). [The 37signals Guide to Internal Communication](https://basecamp.com/guides/how-we-communicate). Primary source, accessed 2026-12-27.

[^how-we-work]: 37signals (2026). [How we work](https://5.basecamp-help.com/article/1064-how-we-work). Primary source, accessed 2026-12-27.

[^card-tables]: 37signals (2026). [Card Tables](https://5.basecamp-help.com/article/1063-card-tables). Primary source, accessed 2026-12-27.

[^hill-chart]: 37signals (2026). [Tracking work on the Hill Chart](https://5.basecamp-help.com/article/1066-tracking-work-on-the-hill-chart). Primary source, accessed 2026-12-27.

[^check-ins]: 37signals (2026). [Automatic Check-Ins](https://5.basecamp-help.com/article/1051-automatic-check-ins). Primary source, accessed 2026-12-27.

[^su-implement]: Ryan Singer (2019). [How to Implement Shape Up in Basecamp](https://basecamp.com/shapeup/4.0-appendix-01). Primary source, accessed 2026-12-27.

[^su-bet]: Ryan Singer (2019). [The Betting Table](https://basecamp.com/shapeup/2.2-chapter-08). Primary source, accessed 2026-12-27.

[^su-small]: Ryan Singer (2019). [Adjust to Your Size](https://basecamp.com/shapeup/4.1-appendix-02). Primary source, accessed 2026-12-27.
