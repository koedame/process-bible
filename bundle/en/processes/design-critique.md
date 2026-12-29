---
type: Process
title: Design Critique
description: A facilitated conversation in which colleagues say whether a piece of design work in progress meets its objectives.
x-pb-id: design-critique
x-pb-aliases: [Design crit]
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-origin:
  by: [Design practitioners]
  year: 2016
  source: nng
x-pb-relations:
  - to: code-review
    type: confused-with
    note: Both put work before a second person; in this site's view a code review usually ends in an approval and a critique does not.
x-pb-solves:
  - problem: design-flaws-found-in-code
    how: Developers who join can question technical feasibility while a design can still be changed.
    evidence: field
    source: nng
  - problem: knowledge-silos
    how: A Government Digital Service designer reports that team members value the early view of what is coming.
    evidence: field
    source: gds-2017
  - problem: shared-practice-lost
    how: Many designers at a UK Home Office crit found sharing work across projects interesting.
    evidence: field
    source: ho-2020
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: A critique needs agreement on the problem first, which Gibbons says likely means a clear understanding of users.
    evidence: field
    source: nng
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: Sessions can be held at any stage, usually several times for successive versions of one design.
    evidence: field
    source: nng
  - when: { cost-of-late-change: high }
    effect: fits
    why: Problems raised before the design is final can be changed without adding cost or time.
    evidence: field
    source: nng
  - when: { team-count: several }
    effect: fits
    why: Designers on different parts of a project can spot inconsistencies in each other's drafts.
    evidence: field
    source: nng
  - when: { customer-access: milestones-only }
    effect: strains
    why: Colleagues can fill the gap with their own preferences when nobody has recent evidence from users.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: Researchers have tested language models as a source of design feedback, and in a 2024 study GPT-4 gave useful comments but missed most of the violations that experts and the model found together.
  source: duan-2024
x-pb-sources:
  - key: nng
    title: "Design Critiques: Encourage a Positive Culture to Improve Products"
    author: Sarah Gibbons
    year: 2016
    url: https://www.nngroup.com/articles/design-critiques/
    kind: primary
    accessed: 2026-12-27
  - key: gds-2017
    title: Using design crits to improve collaboration
    author: Blanca Tortajada
    year: 2017
    url: https://designnotes.blog.gov.uk/2017/11/27/using-design-crits-to-improve-collaboration/
    kind: field
    accessed: 2026-12-27
  - key: hmrc-2016
    title: Advanced content design training at HMRC
    author: [Christine Cawthorne, Julie White]
    year: 2016
    url: https://insidegovuk.blog.gov.uk/2016/10/03/advanced-content-design-training-at-hmrc/
    kind: field
    accessed: 2026-12-27
  - key: ho-2020
    title: Running our first remote design crit
    author: [Mariana Viegas Bennett, Sue Spevack, Karwai Pun]
    year: 2020
    url: https://hodigital.blog.gov.uk/2020/06/05/running-our-first-remote-design-crit/
    kind: field
    accessed: 2026-12-27
  - key: feng-2023
    title: Understanding Collaborative Practices and Tools of Professional UX Practitioners in Software Organizations
    author: [K. J. Kevin Feng, Tony W. Li, Amy X. Zhang]
    year: 2023
    url: https://arxiv.org/abs/2302.11845
    kind: field
    accessed: 2026-12-27
  - key: duan-2024
    title: Generating Automatic Feedback on UI Mockups with Large Language Models
    author: [Peitong Duan, Jeremy Warner, Yang Li, Bjoern Hartmann]
    year: 2024
    url: https://arxiv.org/abs/2403.13139
    kind: field
    accessed: 2026-12-27
  - key: chen-2026
    title: "CritiqueCrew: Orchestrating Multi-Perspective Conversational Design Critique"
    author: [Xiaojiao Chen, Jiahuan Zhou, Yunfeng Shu, Ruihan Wang, Qinghua Liu]
    year: 2026
    url: https://arxiv.org/abs/2602.01796
    kind: field
    accessed: 2026-12-27
x-pb-kit: design-critique
x-pb-reviewed: 2026-12-27
---
A design critique analyzes a design and gives feedback on whether it meets its objectives, usually as a group conversation meant to improve it. Sarah Gibbons of Nielsen Norman Group calls a session held only for that purpose a standalone critique.[^nng]

## At a glance

![Two rows of design work of equal length: in the first, three critiques come at intervals, each handing work to peers and feedback back to the designer; in the second, one design review at the end ends in an approval gate](design-critique.svg)

Time runs from left to right, and both rows show the same stretch of design work. Above, the designer brings unfinished work to colleagues several times and takes their observations back into it. Below, a design review is held at the end to approve the work and move on. Gibbons draws this line between the two; she also notes that a usability expert can do a design review.[^nng] Each arc shows how long work runs before someone judges it.

## Words used here

| Word | What it means here |
|---|---|
| Design review | In Gibbons's use, usually an evaluation of a design against a set of heuristics. A usability expert can do it, or a meeting at the end of the creative process can hold it to gain approval.[^nng] |
| Design objectives | The goals agreed for the work, against which comments are made.[^nng] |
| Presenter | The person or people who share the design to get feedback.[^nng] |
| Facilitator | The team member who runs the session: sets scope and agenda, keeps time and keeps the talk on track.[^nng] |

## Where it comes from

None of the sources cited here names an inventor or a first year. The year on this page is that of the earliest descriptions cited here, both from October 2016.[^hmrc-2016][^nng] Gibbons's article describes an existing practice and draws on Adam Connor and Aaron Irizarry's book *Discussing Design* (2015) for facilitation.[^nng]

UK government teams have written up their use of it. A 2016 post describes content crits at the Government Digital Service (GDS).[^hmrc-2016] A GDS designer described design crits in 2017, and the Home Office wrote in 2020 that its crits built on the GDS work.[^gds-2017][^ho-2020]

## What it solves

- **Feedback that is only taste.** A critique starts from agreed design objectives and a clear scope, so that comments can be tied to a goal.[^nng]
- **Design seen late by the people who build it.** Developers who join can plan for coming designs and question feasibility while changes are still cheap.[^nng]
- **A team that does not know what is coming.** Team members at GDS said crits gave everyone an early view and a voice, and helped build shared understanding.[^gds-2017]
- **Designers who work apart.** After a remote crit, Home Office designers said it helped to share work and get "a fresh pair of eyes". The session also gave them room to chat and connect.[^ho-2020]

## What it does not solve

- **Not knowing the users.** Gibbons writes that there must be agreement on the problem, which likely means understanding users and their needs. Without this, feedback is subjective and baseless.[^nng]
- **Approval.** GDS content crits were for sharing ideas. Their ground rules said not to use one in place of the second-person check or approval.[^hmrc-2016]
- **Solving the problem in the room.** A GDS designer acknowledges suggested solutions and reminds people that the session gathers feedback.[^gds-2017] Gibbons lists rushing to problem-solving as a pitfall.[^nng]
- **Our reading:** it does not test the design with users. Colleagues can predict where people will struggle, and only watching users shows it.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| The design will go through several versions | fits | Sessions can happen at any stage, usually one for each of several iterations.[^nng] |
| Late changes are expensive | fits | Gibbons says critiquing ongoing work allows changes before the design is final, without affecting cost and timeline.[^nng] |
| Several designers on one product | fits | Early critiques of each other's drafts can expose inconsistencies.[^nng] |
| Nobody has evidence about users | strains | **Our reading:** the loudest preference wins. |
| The organization resists it | strains | Gibbons reports that critique can run against organizational structure or meet objections, and advises starting small.[^nng] |

## Strengths and weaknesses

- **Strength:** it is small to start. Gibbons suggests 30 minutes a week of round-robin critique on a teammate's project.[^nng]
- **Strength:** talking adds something that notes do not. A survey of 114 UX practitioners at US software organizations reports that the verbal side of live critiques with other UX practitioners was seen as valuable.[^feng-2023]
- **Our reading:** what is only said can be lost. Many participants in that survey felt that much of their justification and documentation happened verbally.[^feng-2023]
- **Weakness:** it takes time. In interviews with 15 practitioners, an interaction designer said one full cycle, from internal reviews to agreement across teams, could take about five hours.[^chen-2026]

## How it goes wrong

Gibbons lists these pitfalls, among others:[^nng]

- **No agreed objectives.** Personas or objectives are not agreed before the session.[^nng]
- **Sessions that run too long.** The facilitator's job includes keeping time.[^nng]
- **The presenter takes it personally.** Showing unfinished work is uncomfortable, and a new practice makes it more so.[^nng]
- **Only the negatives.** Participants can be asked for what works as well as what could improve.[^nng]

**Our reading:** another sign is a presenter who leaves with a list of orders. In the content crits a 2016 post describes, the writer stayed the authority and did not have to take any suggestion.[^hmrc-2016]

Running it remotely has its own trouble. The Home Office team found that using Slack, email and video at once felt overwhelming. Breaks were too short for informal chat.[^ho-2020]

## How to adopt it

1. Pick one piece of unfinished work, and send it out beforehand.[^nng]
2. Name a presenter, a facilitator and a note-taker. Rotate the facilitator.[^nng]
3. Open with the users, the objective, the stage and the kind of feedback wanted.[^nng][^gds-2017]
4. Go round the table so that everyone speaks, and ask how a choice serves the objective.[^nng]
5. Note suggestions without solving them there.[^gds-2017]
6. Send the notes and the actions afterwards.[^nng] Hold crits on a regular rhythm.[^gds-2017]

## How it relates

A [DesignOps](designops.md) team can keep the sessions going: the Home Office team provided tools and training to designers and ran a crit every two months.[^ho-2020] [Code review](code-review.md) also puts work before a second person. **Our reading:** the difference that matters is that code review usually ends in an approval, and a critique does not.

## What changes with AI

Gibbons's 2016 article predates current language models and does not discuss AI.[^nng]

- A 2024 study built a Figma plugin in which GPT-4 checked interfaces against design guidelines. Across its suggestions, 52% were rated accurate and 49% helpful or very helpful. Their usefulness fell over rounds of revision.[^duan-2024]
- On 12 interfaces in that study, 12 experts and GPT-4 together found 100 distinct violations: 62 by the experts alone, 29 by both and 9 by GPT-4 alone. GPT-4 is credited here only with suggestions rated helpful. This compares individual evaluation against guidelines, not a group critique.[^duan-2024]
- A 2026 paper presents a tool that critiques from three roles: user experience, product and engineering. In one of its studies, designers found more issues with it than with an existing AI plugin. It did not compare the tool with a session among colleagues.[^chen-2026]
- **Our reading:** a model can clear obvious faults before the session. The session is still where colleagues weigh trade-offs and learn what others are making.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^nng]: Sarah Gibbons (2016). [Design Critiques: Encourage a Positive Culture to Improve Products](https://www.nngroup.com/articles/design-critiques/). Primary source, accessed 2026-12-27.

[^gds-2017]: Blanca Tortajada (2017). [Using design crits to improve collaboration](https://designnotes.blog.gov.uk/2017/11/27/using-design-crits-to-improve-collaboration/). Field study or report, accessed 2026-12-27.

[^hmrc-2016]: Christine Cawthorne, Julie White (2016). [Advanced content design training at HMRC](https://insidegovuk.blog.gov.uk/2016/10/03/advanced-content-design-training-at-hmrc/). Field study or report, accessed 2026-12-27.

[^ho-2020]: Mariana Viegas Bennett, Sue Spevack, Karwai Pun (2020). [Running our first remote design crit](https://hodigital.blog.gov.uk/2020/06/05/running-our-first-remote-design-crit/). Field study or report, accessed 2026-12-27.

[^feng-2023]: K. J. Kevin Feng, Tony W. Li, Amy X. Zhang (2023). [Understanding Collaborative Practices and Tools of Professional UX Practitioners in Software Organizations](https://arxiv.org/abs/2302.11845). Field study or report, accessed 2026-12-27.

[^duan-2024]: Peitong Duan, Jeremy Warner, Yang Li, Bjoern Hartmann (2024). [Generating Automatic Feedback on UI Mockups with Large Language Models](https://arxiv.org/abs/2403.13139). Field study or report, accessed 2026-12-27.

[^chen-2026]: Xiaojiao Chen, Jiahuan Zhou, Yunfeng Shu, Ruihan Wang, Qinghua Liu (2026). [CritiqueCrew: Orchestrating Multi-Perspective Conversational Design Critique](https://arxiv.org/abs/2602.01796). Field study or report, accessed 2026-12-27.
