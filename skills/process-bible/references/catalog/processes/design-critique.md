# Design Critique

`design-critique` · practice · Building it right · also called Design crit

A facilitated conversation in which colleagues say whether a piece of design work in progress meets its objectives.

* This page as Markdown: https://process-bible.koeda.me/processes/design-critique.md
* Origin: Design practitioners, 2016
* Starter kit: [Start design critiques](../kits/design-critique.md)
* With AI (re-evaluated): Researchers have tested language models as a source of design feedback, and in a 2024 study GPT-4 gave useful comments but missed most of the violations that experts and the model found together.[^duan-2024]

## Words used here

| Word | What it means here |
|---|---|
| Design review | In Gibbons's use, usually an evaluation of a design against a set of heuristics. A usability expert can do it, or a meeting at the end of the creative process can hold it to gain approval.[^nng] |
| Design objectives | The goals agreed for the work, against which comments are made.[^nng] |
| Presenter | The person or people who share the design to get feedback.[^nng] |
| Facilitator | The team member who runs the session: sets scope and agenda, keeps time and keeps the talk on track.[^nng] |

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

## How to adopt it

1. Pick one piece of unfinished work, and send it out beforehand.[^nng]
2. Name a presenter, a facilitator and a note-taker. Rotate the facilitator.[^nng]
3. Open with the users, the objective, the stage and the kind of feedback wanted.[^nng][^gds-2017]
4. Go round the table so that everyone speaks, and ask how a choice serves the objective.[^nng]
5. Note suggestions without solving them there.[^gds-2017]
6. Send the notes and the actions afterwards.[^nng] Hold crits on a regular rhythm.[^gds-2017]

## How it goes wrong

Gibbons lists these pitfalls, among others:[^nng]

- **No agreed objectives.** Personas or objectives are not agreed before the session.[^nng]
- **Sessions that run too long.** The facilitator's job includes keeping time.[^nng]
- **The presenter takes it personally.** Showing unfinished work is uncomfortable, and a new practice makes it more so.[^nng]
- **Only the negatives.** Participants can be asked for what works as well as what could improve.[^nng]

**Our reading:** another sign is a presenter who leaves with a list of orders. In the content crits a 2016 post describes, the writer stayed the authority and did not have to take any suggestion.[^hmrc-2016]

Running it remotely has its own trouble. The Home Office team found that using Slack, email and video at once felt overwhelming. Breaks were too short for informal chat.[^ho-2020]

## Problems it addresses

* `design-flaws-found-in-code`: Developers who join can question technical feasibility while a design can still be changed. (a study or report)[^nng]
* `knowledge-silos`: A Government Digital Service designer reports that team members value the early view of what is coming. (a study or report)[^gds-2017]
* `shared-practice-lost`: Many designers at a UK Home Office crit found sharing work across projects interesting. (a study or report)[^ho-2020]

## Problems it is named as not solving

* `user-needs-unknown`: A critique needs agreement on the problem first, which Gibbons says likely means a clear understanding of users. (a study or report)[^nng]

## The rows the chooser weighs

* Fits `requirements=evolving`: Sessions can be held at any stage, usually several times for successive versions of one design. (a study or report)[^nng]
* Fits `cost-of-late-change=high`: Problems raised before the design is final can be changed without adding cost or time. (a study or report)[^nng]
* Fits `team-count=several`: Designers on different parts of a project can spot inconsistencies in each other's drafts. (a study or report)[^nng]
* Strains `customer-access=milestones-only`: **Our reading:** Colleagues can fill the gap with their own preferences when nobody has recent evidence from users.

## Relations

* this confused-with [Code review (modern code review)](code-review.md): Both put work before a second person; in this site's view a code review usually ends in an approval and a critique does not.
* [DesignOps](designops.md) used-with this: The Home Office design operations team reported regular design crits as part of how it supports designers.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^nng]: Sarah Gibbons (2016). [Design Critiques: Encourage a Positive Culture to Improve Products](https://www.nngroup.com/articles/design-critiques/). Primary source, accessed 2026-12-27.

[^gds-2017]: Blanca Tortajada (2017). [Using design crits to improve collaboration](https://designnotes.blog.gov.uk/2017/11/27/using-design-crits-to-improve-collaboration/). Field study or report, accessed 2026-12-27.

[^hmrc-2016]: Christine Cawthorne, Julie White (2016). [Advanced content design training at HMRC](https://insidegovuk.blog.gov.uk/2016/10/03/advanced-content-design-training-at-hmrc/). Field study or report, accessed 2026-12-27.

[^ho-2020]: Mariana Viegas Bennett, Sue Spevack, Karwai Pun (2020). [Running our first remote design crit](https://hodigital.blog.gov.uk/2020/06/05/running-our-first-remote-design-crit/). Field study or report, accessed 2026-12-27.

[^feng-2023]: K. J. Kevin Feng, Tony W. Li, Amy X. Zhang (2023). [Understanding Collaborative Practices and Tools of Professional UX Practitioners in Software Organizations](https://arxiv.org/abs/2302.11845). Field study or report, accessed 2026-12-27.

[^duan-2024]: Peitong Duan, Jeremy Warner, Yang Li, Bjoern Hartmann (2024). [Generating Automatic Feedback on UI Mockups with Large Language Models](https://arxiv.org/abs/2403.13139). Field study or report, accessed 2026-12-27.

[^chen-2026]: Xiaojiao Chen, Jiahuan Zhou, Yunfeng Shu, Ruihan Wang, Qinghua Liu (2026). [CritiqueCrew: Orchestrating Multi-Perspective Conversational Design Critique](https://arxiv.org/abs/2602.01796). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
