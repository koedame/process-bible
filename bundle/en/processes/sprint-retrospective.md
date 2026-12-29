---
type: Process
title: Sprint Retrospective
description: The Scrum event that closes a Sprint, where the team looks at how it worked and picks changes to make.
x-pb-id: sprint-retrospective
x-pb-aliases: [Iteration retrospective, Sprint retro, Heartbeat retrospective]
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-origin:
  by: [Norm Kerth, Alistair Cockburn]
  year: 2001
  source: aa-retro
x-pb-relations:
  - to: scrum
    type: part-of
    note: It is one of the events the Scrum Guide defines.
  - to: sprint
    type: part-of
    note: It concludes the Sprint.
  - to: sprint-review
    type: confused-with
    note: The Review looks at what was built, the Retrospective at how the team worked.
  - to: manifesto-for-agile-software-development
    type: implements
    note: One of the principles behind the Manifesto asks the team to reflect at regular intervals and adjust.
x-pb-solves:
  - problem: no-regular-improvement
    how: A fixed event at the end of every Sprint asks which changes would most improve how the team works.
    evidence: origin
    source: guide
x-pb-does-not-solve:
  - problem: cross-team-dependencies
    how: In one large project, two teams' retrospective minutes held mostly team-level issues and actions.
    evidence: field
    source: dingsoyr-2018
x-pb-fit:
  - when: { team-count: one }
    effect: fits
    why: One team can decide most changes to its own way of working and try them in the next Sprint.
    evidence: reading
  - when: { team-count: many }
    effect: strains
    why: In one large project, retrospectives held team by team mostly stayed with issues inside the team.
    evidence: field
    source: dingsoyr-2018
x-pb-ai-era:
  status: re-evaluated
  summary: A 2025 preprint tried a language model for sorting retrospective comments and found that it lost some of them.
  source: spichkova-2025
x-pb-sources:
  - key: guide
    title: The Scrum Guide (November 2020)
    author: [Ken Schwaber, Jeff Sutherland]
    year: 2020
    url: https://scrumguides.org/scrum-guide.html
    kind: primary
    accessed: 2026-12-26
  - key: aa-retro
    title: "Agile Alliance Glossary: Heartbeat Retrospective"
    author: Agile Alliance
    year: n.d.
    url: https://agilealliance.org/glossary/heartbeat-retrospective/
    kind: commentary
    accessed: 2026-12-26
  - key: derby-larsen
    title: "Agile Retrospectives: Making Good Teams Great (publisher's page, first edition)"
    author: [Esther Derby, Diana Larsen]
    year: 2006
    url: https://pragprog.com/titles/dlret/agile-retrospectives/
    kind: primary
    accessed: 2026-12-26
  - key: prime-directive
    title: The Prime Directive (Agile Retrospective Resource Wiki)
    author: Agile Retrospective Resource Wiki
    year: 2019
    url: https://retrospectivewiki.org/index.php?title=The_Prime_Directive
    kind: commentary
    accessed: 2026-12-26
  - key: matthies-2020
    title: Towards Empirically Validated Remedies for Scrum Retrospective Headaches
    author: [Christoph Matthies, Franziska Dobrigkeit]
    year: 2020
    url: https://arxiv.org/abs/1910.08763
    kind: field
    accessed: 2026-12-26
  - key: matthies-2021
    title: "Experience vs Data: A Case for More Data-informed Retrospective Activities"
    author: [Christoph Matthies, Franziska Dobrigkeit]
    year: 2021
    url: https://arxiv.org/abs/2101.01528
    kind: commentary
    accessed: 2026-12-26
  - key: dingsoyr-2018
    title: Learning in the Large - An Exploratory Study of Retrospectives in Large-Scale Agile Development
    author: [Torgeir Dingsøyr, Marius Mikalsen, Anniken Solem, Kathrine Vestues]
    year: 2018
    url: https://arxiv.org/abs/1805.10310
    kind: field
    accessed: 2026-12-26
  - key: verwijs-2022
    title: A Theory of Scrum Team Effectiveness
    author: [Christiaan Verwijs, Daniel Russo]
    year: 2022
    url: https://arxiv.org/abs/2105.12439
    kind: field
    accessed: 2026-12-26
  - key: spichkova-2025
    title: "Agile Retrospectives: What went well? What didn't go well? What should we do?"
    author: [Maria Spichkova, Hina Lee, Kevin Iwan, Madeleine Zwart, Yuwon Yoon, Xiaohan Qin]
    year: 2025
    url: https://arxiv.org/abs/2504.11780
    kind: field
    accessed: 2026-12-26
x-pb-kit: sprint-retrospective
x-pb-reviewed: 2026-12-26
---
The Sprint Retrospective is the Scrum event in which the team plans ways to increase quality and effectiveness. It closes the Sprint and lasts at most three hours for a one-month Sprint, usually less for a shorter one.[^guide]

## At a glance

![Problems from different days of a Sprint are held until the Retrospective, the chosen changes go into the next Sprint, and the following Retrospective can judge them](sprint-retrospective.svg)

Time runs from left to right over two Sprints. Each card is a problem met during the first Sprint and held for the Retrospective, and the line behind it is the wait until the team sits down to look. A problem from the first days waits almost the whole Sprint. The change chosen at the Retrospective goes into the next Sprint, and the arc shows that a full Sprint passes before the following Retrospective can judge it.

## Words used here

| Word | What it means here |
|---|---|
| Scrum Team | One Scrum Master, one Product Owner and the Developers.[^guide] |
| Sprint Backlog | The Developers' plan for the Sprint, made of its goal, the selected items and the plan for delivering them.[^guide] |
| Definition of Done | The statement of the quality work must reach to be part of the product's usable result.[^guide] The retrospective can inspect the statement itself.[^guide] |
| Iteration | A timebox during which development takes place, usually of fixed length. The glossary treats "iteration retrospective" and "sprint retrospective" as names for the same meeting.[^aa-retro] |
| Headaches | The study's word for recurring problems with retrospectives themselves.[^matthies-2020] |

## Where it comes from

Teams were looking back at their work before the event had this name. The Agile Alliance glossary says that Alistair Cockburn's 1997 book describes projects, dating as far back as 1993, that did so informally. It dates the first description of a "reflection workshop" in an Agile project, by Cockburn, and Norm Kerth's book on project retrospectives to 2001.[^aa-retro]

In the same year the principles behind the Agile Manifesto asked teams to reflect at regular intervals, though the glossary notes that this was not necessarily common practice yet.[^aa-retro] Esther Derby and Diana Larsen's book of 2006 set out retrospectives that are iterative, against ones held only at the end of a project, which its publisher calls too late to help.[^derby-larsen]

The current Scrum Guide defines the Sprint Retrospective as one of the events inside every Sprint.[^guide] The glossary treats "sprint retrospective" and "iteration retrospective" as names for the same regular meeting.[^aa-retro]

## What it solves

- **No set time to fix how the team works.** The team inspects individuals, interactions, processes, tools and its Definition of Done, then identifies the most helpful changes.[^guide]
- **Wrong assumptions that stay unexamined.** Assumptions that led the team astray are identified and their origins explored.[^guide]
- **Changes that are agreed and then drift.** The guide asks for the most impactful improvements to be addressed as soon as possible, and allows them into the next Sprint Backlog.[^guide] **Our reading:** putting a change there makes it visible work with a place in the plan.

## What it does not solve

- **Problems between teams.** A study read the minutes of 10 retrospectives held by two of four teams in a large project. Most of the 109 issues and 36 action items stayed at team level.[^dingsoyr-2018]
- **Our reading:** follow-through is not automatic. The event produces a decision to change. Somebody still has to do the work, and the next Sprint's urgent items compete with it.
- **Our reading:** it does not judge the product. Whether the team built the right thing is the subject of the [Sprint Review](sprint-review.md), and a team that skips the Review can improve how it works while users ignore the result.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| One team | fits | **Our reading:** it can decide most changes to its own work and try them at once. |
| Many teams | strains | Short team-level retrospectives in one large project mostly addressed team-level issues; the study's authors suggest project-level ones too.[^dingsoyr-2018] |

## Strengths and weaknesses

In its 13 qualitative case studies, a study of Scrum teams observed that most held a retrospective every Sprint and others less often. Teams that varied the format and theme tended to produce more improvements, in more areas, than teams that repeated one format.[^verwijs-2022]

- **Strength:** the guide makes it the event that concludes every Sprint.[^guide] **Our reading:** looking at how the team works then does not wait for someone to call a meeting.
- **Weakness:** a 2021 review looked at one popular online collection of retrospective activities. Of its 35 activities for gathering data, 30 made no mention of software project data.[^matthies-2021]
- **Weakness:** it costs the whole team's time, and poor execution can get the practice discredited.[^aa-retro]

## How it goes wrong

- **The same issues return.** Identical issues at each retrospective, with no measurable improvement, may signal an empty ritual.[^aa-retro]
- **Talk without action.** Case studies of student and company teams list "All Talk–No Action", with few outcomes that define next steps, among the recurring headaches they observed.[^matthies-2020]
- **People hold back.** A manager's presence, for instance, may inhibit discussion of performance issues.[^aa-retro]
- **Too many or too few actions.** The glossary calls it a mistake to have too few or too many, and says one or two improvement ideas per iteration may well be enough.[^aa-retro]

In the same case studies, the authors judged that a chosen activity remedied the targeted headache in 9 of 10 attempts. Three of 18 uses of an activity also brought new headaches. The studies covered six Scrum teams, four of them student teams.[^matthies-2020]

## How to adopt it

Steps 2 and 3 use formats from the sources cited on them. **Our reading:** steps 1, 4, 5 and 6 are our advice around those formats.

1. Hold it at the end of every Sprint, with the whole Scrum Team.
2. Open by reading Kerth's Prime Directive: "Regardless of what we discover, we understand and truly believe that everyone did the best job they could, given what they knew at the time, their skills and abilities, the resources available, and the situation at hand."[^prime-directive]
3. Follow Derby and Larsen's five phases: set the stage, gather data, generate insights, decide what to do, close.[^matthies-2020]
4. Bring facts from the Sprint, such as what was finished and what waited, along with memories.
5. Choose one or two changes, name who does each, and put them in the next Sprint Backlog.
6. Begin the next retrospective by asking whether they worked.

## How it relates

It is part of [Scrum](scrum.md) and concludes each [Sprint](sprint.md).[^guide] It comes after the [Sprint Review](sprint-review.md), which looks at the result, and before the next [Sprint Planning](sprint-planning.md).[^guide] The [Agile Manifesto](manifesto-for-agile-software-development.md) states the principle of regular reflection without prescribing this event.

## What changes with AI

The 2020 guide does not mention AI.[^guide]

- A 2025 preprint tested ChatGPT-4 turbo on sorting 200 retrospective comments that the authors wrote, and reports one run per prompt. A first prompt offered two groups and did not forbid removal, and 96 comments were missing from the output. With two prompts that forbade removal, 7 and 4 were still missing.[^spichkova-2025]
- The same authors report that the model struggled with comments that need knowledge of Scrum, with vaguely worded ones and with ones containing "but".[^spichkova-2025]
- **Our reading:** if a model groups or summarizes the comments, check that every one is still there. A person whose point vanished is unlikely to raise it twice.
- **Our reading:** when coding agents do part of the work, their instructions and checks are part of "tools" and "processes", and a retrospective is a natural place to change them.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^aa-retro]: Agile Alliance (n.d.). [Agile Alliance Glossary: Heartbeat Retrospective](https://agilealliance.org/glossary/heartbeat-retrospective/). Commentary, accessed 2026-12-26.

[^derby-larsen]: Esther Derby, Diana Larsen (2006). [Agile Retrospectives: Making Good Teams Great (publisher's page, first edition)](https://pragprog.com/titles/dlret/agile-retrospectives/). Primary source, accessed 2026-12-26.

[^prime-directive]: Agile Retrospective Resource Wiki (2019). [The Prime Directive (Agile Retrospective Resource Wiki)](https://retrospectivewiki.org/index.php?title=The_Prime_Directive). Commentary, accessed 2026-12-26.

[^matthies-2020]: Christoph Matthies, Franziska Dobrigkeit (2020). [Towards Empirically Validated Remedies for Scrum Retrospective Headaches](https://arxiv.org/abs/1910.08763). Field study or report, accessed 2026-12-26.

[^matthies-2021]: Christoph Matthies, Franziska Dobrigkeit (2021). [Experience vs Data: A Case for More Data-informed Retrospective Activities](https://arxiv.org/abs/2101.01528). Commentary, accessed 2026-12-26.

[^dingsoyr-2018]: Torgeir Dingsøyr, Marius Mikalsen, Anniken Solem, Kathrine Vestues (2018). [Learning in the Large - An Exploratory Study of Retrospectives in Large-Scale Agile Development](https://arxiv.org/abs/1805.10310). Field study or report, accessed 2026-12-26.

[^verwijs-2022]: Christiaan Verwijs, Daniel Russo (2022). [A Theory of Scrum Team Effectiveness](https://arxiv.org/abs/2105.12439). Field study or report, accessed 2026-12-26.

[^spichkova-2025]: Maria Spichkova, Hina Lee, Kevin Iwan, Madeleine Zwart, Yuwon Yoon, Xiaohan Qin (2025). [Agile Retrospectives: What went well? What didn't go well? What should we do?](https://arxiv.org/abs/2504.11780). Field study or report, accessed 2026-12-26.
