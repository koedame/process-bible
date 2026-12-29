---
type: Process
title: Dynamic Systems Development Method
description: A framework for delivery that fixes time and resources and varies how much is delivered.
x-pb-id: dynamic-systems-development-method
x-pb-aliases: [DSDM, DSDM Atern, DSDM Agile Project Framework]
x-pb-kind: framework
x-pb-layer: team-cadence
x-pb-origin:
  by: [DSDM Consortium]
  year: 1994
  source: launch-1995
x-pb-relations:
  - to: rapid-application-development
    type: derived-from
    note: A talk co-presented by a DSDM Consortium director says DSDM evolved from RAD.
  - to: timeboxing
    type: used-with
    note: Its iterations are timeboxes, and each one has to end within its box.
  - to: scrum
    type: used-with
    note: A 2019 literature review says DSDM is designed to complement other agile approaches such as Scrum.
  - to: prince2
    type: used-with
    note: A 2019 literature review says DSDM is designed to be tailored easily to traditional methods such as PRINCE2.
x-pb-solves:
  - problem: scope-priority-fights
    how: A vendor account says it holds time, cost and quality and varies scope with MoSCoW priorities.
    evidence: field
    source: caine-2011
  - problem: requirements-unstatable
    how: At its 1995 launch the consortium said the method replaced formal specifications with an incremental working model, a press report records.
    evidence: field
    source: launch-1995
  - problem: dates-slip
    how: An account of one software vendor that adopted DSDM Atern reports three releases on time in the twelve months after a late one.
    evidence: field
    source: caine-2011
x-pb-does-not-solve:
  - problem: code-health-declines
    how: A 2010 comparative review, citing the 1997 book, reports that DSDM leaves detailed practices to each organization.
    evidence: field
    source: review-2010
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: A 2002 review reports that the 1997 suitability filter asks for flexible requirements, specified only at a high level.
    evidence: field
    source: review-2002
  - when: { requirements: fixed-upfront }
    effect: strains
    why: The 1997 filter, as the review reports it, says the benefits will not be achieved if detailed requirements are fixed before developers start.
    evidence: field
    source: review-2002
  - when: { customer-access: milestones-only }
    effect: strains
    why: A 2002 review reports that the 1997 principles call active user involvement imperative.
    evidence: field
    source: review-2002
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: The method varies scope to hold the date, and such a contract takes that option away.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The DSDM material read for this page does not mention AI agents.
x-pb-sources:
  - key: launch-1995
    title: Dynamic Systems Consortium Launches RAD Method
    author: [CBR Staff Writer]
    year: 1995
    url: https://www.techmonitor.ai/technology/dynamic_systems_consortium_launches_rad_method
    kind: commentary
    accessed: 2026-12-26
  - key: talk-2016
    title: Essentializing the DSDM Agile Project Framework (conference slides)
    author: [Vic Page, Roly Stimson]
    year: 2016
    url: https://www.ivarjacobson.com/files/field_iji_file/article/essentializingdsdm_1.pdf
    kind: primary
    accessed: 2026-12-26
  - key: review-2002
    title: "Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)"
    author: [Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta]
    year: 2002
    url: https://arxiv.org/abs/1709.08439
    kind: commentary
    accessed: 2026-12-26
  - key: review-2010
    title: "Agile Software Development Methods: A Comparative Review"
    author: [Pekka Abrahamsson, Nilay Oza, Mikko T. Siponen]
    year: 2010
    url: https://arxiv.org/abs/1903.10913
    kind: commentary
    accessed: 2026-12-26
  - key: koi-akrofi-2019
    title: "Understanding the Characteristics, Benefits and Challenges of Agile IT Project Management: A Literature Based Perspective"
    author: [Godfred Yaw Koi-Akrofi, Joyce Koi-Akrofi, Henry Akwetey Matey]
    year: 2019
    url: https://arxiv.org/abs/1910.06218
    kind: commentary
    accessed: 2026-12-26
  - key: caine-2011
    title: DSDM Atern Enables More than Just Agility
    author: [Matthew Caine]
    year: 2011
    url: https://www.agilealliance.org/wp-content/uploads/2016/01/DSDM-Enables-More-than-Just-Agility-Final-EN-2-For-Viewing.pdf
    kind: field
    accessed: 2026-12-26
  - key: kongyai-2011
    title: "Adaptation of Agile Practices: A Systematic Review and Survey (master's thesis)"
    author: [Budsadee Kongyai, Edi Edi]
    year: 2011
    url: https://www.diva-portal.org/smash/get/diva2:832040/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-26
  - key: manifesto-history
    title: "History: The Agile Manifesto"
    author: [Jim Highsmith]
    year: 2001
    url: https://agilemanifesto.org/history.html
    kind: primary
    accessed: 2026-12-26
x-pb-kit: dynamic-systems-development-method
x-pb-reviewed: 2026-12-26
---
The Dynamic Systems Development Method (DSDM) is a framework for delivering a system or project in iterations with users involved. A 2002 review puts its central idea this way: fix time and resources, then adjust the amount of functionality.[^review-2002]

## At a glance

![The phases of DSDM from a 1997 book, on a time axis: a feasibility study and a business study done once, then three iterative phases made of timeboxes, with dashed arcs going back from the end to one of three starting points. Below, a separate view of one timebox with a fixed end: the Must have work is delivered and the Should have and Could have work is withdrawn](dynamic-systems-development-method.svg)

The upper part shows the five phases as a 2002 review describes them, drawing on a 1997 book. The two studies happen once, and the three phases after them work in timeboxes and repeat. The dashed arcs show how far back a project may go after implementation, depending on what was left out. If the system meets all requirements, no further work is needed.[^review-2002] The lower part shows one timebox that is running short. Its end stays where it was planned, the Must have work is finished, and lower priorities are withdrawn.[^review-2002][^koi-akrofi-2019]

This page draws on a 1995 press report, a 2016 talk, literature reviews and field accounts. It does not cite the current handbook, so check the present roles, phases and products against it before you adopt them.

## Words used here

| Word | What it means here |
|---|---|
| Timebox | A period with a fixed end inside which work is planned; lower priorities are withdrawn if it runs short.[^review-2002][^koi-akrofi-2019] |
| MoSCoW | A sorting of requirements into Must have, Should have, Could have and Won't have this time.[^koi-akrofi-2019] |
| Feasibility study | The first phase, which assesses whether DSDM suits the project, whether the project is technically possible and what the risks are.[^review-2002] **Our reading:** it is not a market study. |
| Ambassador User | A role for someone from the future user community who brings its knowledge into the project and tells other users about progress.[^review-2002] |
| Iterations | Repeated passes of work, each done as a timebox.[^review-2002] |

## Where it comes from

The DSDM Consortium, based in Ashford, Kent, formed in January 1994. In March 1995 it had more than 70 vendor and end-user members and launched what it claimed was the first industry standard non-proprietary method for Rapid Application Development (RAD).[^launch-1995] The report names Ed Holt of Select Software Tools as its head and Jennifer Stapleton of Logica as chair of the technical workgroup.[^launch-1995]

A 2016 talk by Vic Page, a director of the DSDM Consortium, and Roly Stimson says DSDM evolved from RAD and was created collaboratively from best practice. It dates DSDM Atern to 2007 and the DSDM Agile Project Framework to 2014.[^talk-2016] DSDM representatives were among the people who met in 2001 and agreed the Manifesto for Agile Software Development.[^manifesto-history]

The number of principles changed. The 1995 report gives 13, formalised in September 1994.[^launch-1995] The 2002 review lists nine from the 1997 book.[^review-2002] A 2019 literature review gives eight:[^koi-akrofi-2019] focus on the business need, deliver on time, collaborate, never compromise quality, build incrementally from firm foundations, develop iteratively, communicate continuously and clearly, and demonstrate control.

The same review calls DSDM the backbone of the AgilePM examination, accredited by APMG.[^koi-akrofi-2019] **Our reading:** treat AgilePM as a qualification built on DSDM.

In the version the 2002 review describes, a feasibility study and a business study come first. Then come the functional model iteration, the design and build iteration, and implementation. The review counts 15 roles, including an Executive Sponsor, a Visionary, an Ambassador User, a Technical Coordinator and developers.[^review-2002]

## What it solves

- **Scope fights against a date.** A vendor account says time, cost and quality are held while scope varies.[^caine-2011] Timeboxing and MoSCoW prioritization are presented as two key practices.[^talk-2016] MoSCoW sorts requirements into Must have, Should have, Could have and Won't have this time, and the Should and Could items are withdrawn first when the date is threatened.[^koi-akrofi-2019]
- **Specifications that are wrong or out of date.** At launch the consortium argued that a specification may itself be inaccurate or out of date. The method used an incremental working model in place of formal specifications.[^launch-1995]
- **Releases that miss their dates.** An account of a software vendor, Infonic, reports that a release slipped by three months. In the twelve months after it, three releases were delivered on time and in budget with the same resources. The account credits this to changes that began with adopting DSDM Atern.[^caine-2011]
- **Our reading:** that account is one company, written by a consultant who worked there. It shows what happened after the change and has no comparison group.

## What it does not solve

- **Detailed engineering practice.** A 2010 comparative review, citing the 1997 book, reports that DSDM details no practices, because each organization differs, and tells organizations to develop their own. The reviewers say concrete guidance on how to develop them is not provided.[^review-2010] **Our reading:** plan for coding, review and integration practices from elsewhere. This statement is about the 1997 book.
- **Our reading:** its feasibility study is a weak test of whether people want the product. The 1997 description has it assess whether DSDM suits the project, whether the project is technically possible and what the risks are.[^review-2002] Test demand with another method.
- **Our reading:** a priority list does not make the remaining work smaller. If nearly everything is a Must have, nothing is left to withdraw when time runs short.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements flexible and only set at a high level | fits | The suitability filter from the 1997 book asks for this.[^review-2002] |
| Detailed requirements fixed before development | strains | The same filter says the benefits will not be achieved.[^review-2002] |
| Users cannot take part throughout | strains | The 1997 principles call active user involvement imperative.[^review-2002] |
| Function visible at the user interface, user groups clearly identified | fits | A 1995 report on the launch gives both as conditions.[^launch-1995] |
| Computationally complex software | strains | The same report says the application cannot be computationally complex.[^launch-1995] |
| Contract that fixes scope | strains | **Our reading:** scope is what the method gives up to hold the date. |

The 1997 book also suggests DSDM applies more easily to business systems than to engineering or scientific applications.[^review-2002]

## Strengths and weaknesses

- **Our reading:** the team can agree what will give way before the pressure arrives. The vendor account says MoSCoW provides transparent high-level priority setting and a way to control the contingency.[^caine-2011]
- **Strength:** the 1997 version covers more of the life cycle than many agile methods. The 2002 review says DSDM and RUP provide full coverage and do not need other approaches to support software development.[^review-2002]
- **Our reading:** it is heavy. The 1997 description has 15 roles and five phases with their own outputs, which is a lot for a team of three.[^review-2002]
- **Weakness:** the published evidence is thin. The 2002 review says the eight case studies in the 1997 book show that DSDM is a viable alternative for RAD. It found no identifiable research outside the consortium, although it also classes DSDM as "active", with experience reports and research.[^review-2002] A 2010 review calls empirical support for DSDM in the agile literature almost nonexistent.[^review-2010] A survey of agile practitioners for a 2011 master's thesis had 468 complete responses, and only four of those people named DSDM as their main agile approach, too few for its authors to conclude much.[^kongyai-2011]

## How it goes wrong

- **Users do not take part.** The 1997 book's filter warns that if the project is not really time-constrained and users therefore do not participate, developers may get frustrated and start guessing what is needed.[^review-2002]
- **Managers may still want to set the estimates.** The vendor account says managers may remain tempted to influence estimates after adoption, for example by insisting that a task takes a set number of days.[^caine-2011]
- **Defects lose to new features.** The same account says that at a software vendor, developers focus on new functions, and bugs stay unfixed unless someone escalates them. Infonic planned one timebox for fixing defects at the start of a release and one for regression testing at the end.[^caine-2011]
- **Team decisions are checked again above the team.** A comment from one of the four DSDM users in the 2011 survey says decisions are reviewed again by the product owner and a manager before the timeboxes are decided.[^kongyai-2011]

## How to adopt it

Steps 2 to 4 follow the accounts of DSDM cited above. Steps 1, 5 and 6 are our reading.

1. Name a sponsor who can decide, and at least one user who will take part throughout.
2. Run a short feasibility study. Say no to DSDM if the date is not real or the users are not available.[^review-2002]
3. Agree the high-level requirements and sort them with MoSCoW. Keep enough Should have and Could have items to give up.[^koi-akrofi-2019]
4. Set a timebox and do not move its end. The 2002 review gives a few days to a few weeks as typical.[^review-2002]
5. Let users review what is built inside the timebox, and test as you go.
6. At the end, record what was withdrawn and decide where it goes.

## How it relates

[RAD](rapid-application-development.md) is what DSDM grew from.[^talk-2016] [Timeboxing](timeboxing.md) is one of its two key practices in the 2016 talk, next to MoSCoW.[^talk-2016] A 2019 review says DSDM is designed to be tailored to traditional methods such as [PRINCE2](prince2.md) and to complement [Scrum](scrum.md).[^koi-akrofi-2019] DSDM representatives helped agree the [Agile Manifesto](manifesto-for-agile-software-development.md) in 2001, seven years after the consortium formed.[^manifesto-history][^launch-1995]

## What changes with AI

The launch report, the talk and the reviews cited here do not mention AI agents.[^launch-1995][^talk-2016][^review-2002][^review-2010][^koi-akrofi-2019]

- **Our reading:** when agents write code quickly, a timebox can fill with more Could have items than users can review. Limit each timebox by the review time of the ambassador user.
- **Our reading:** keep the Must have list short and have a person accept each item. Faster building does not show that the item is right.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^launch-1995]: CBR Staff Writer (1995). [Dynamic Systems Consortium Launches RAD Method](https://www.techmonitor.ai/technology/dynamic_systems_consortium_launches_rad_method). Commentary, accessed 2026-12-26.

[^talk-2016]: Vic Page, Roly Stimson (2016). [Essentializing the DSDM Agile Project Framework (conference slides)](https://www.ivarjacobson.com/files/field_iji_file/article/essentializingdsdm_1.pdf). Primary source, accessed 2026-12-26.

[^review-2002]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)](https://arxiv.org/abs/1709.08439). Commentary, accessed 2026-12-26.

[^review-2010]: Pekka Abrahamsson, Nilay Oza, Mikko T. Siponen (2010). [Agile Software Development Methods: A Comparative Review](https://arxiv.org/abs/1903.10913). Commentary, accessed 2026-12-26.

[^koi-akrofi-2019]: Godfred Yaw Koi-Akrofi, Joyce Koi-Akrofi, Henry Akwetey Matey (2019). [Understanding the Characteristics, Benefits and Challenges of Agile IT Project Management: A Literature Based Perspective](https://arxiv.org/abs/1910.06218). Commentary, accessed 2026-12-26.

[^caine-2011]: Matthew Caine (2011). [DSDM Atern Enables More than Just Agility](https://www.agilealliance.org/wp-content/uploads/2016/01/DSDM-Enables-More-than-Just-Agility-Final-EN-2-For-Viewing.pdf). Field study or report, accessed 2026-12-26.

[^kongyai-2011]: Budsadee Kongyai, Edi Edi (2011). [Adaptation of Agile Practices: A Systematic Review and Survey (master's thesis)](https://www.diva-portal.org/smash/get/diva2:832040/FULLTEXT01.pdf). Field study or report, accessed 2026-12-26.

[^manifesto-history]: Jim Highsmith (2001). [History: The Agile Manifesto](https://agilemanifesto.org/history.html). Primary source, accessed 2026-12-26.
