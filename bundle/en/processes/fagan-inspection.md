---
type: Process
title: Fagan inspection
description: A staged peer review in which trained roles prepare alone, meet to record defects, and verify the fixes before the work moves on.
x-pb-id: fagan-inspection
x-pb-kind: practice
x-pb-layer: building-quality
x-pb-origin:
  by: [Michael E. Fagan]
  year: 1976
  source: bacchelli-2013
x-pb-relations:
  - to: pull-request-review
    type: alternative-to
    note: A pull request is reviewed in a tool when a reviewer gets to it. An inspection as NASA's standard sets it out is a planned event with fixed roles and records.
x-pb-solves:
  - problem: defects-found-late
    how: Requirements, designs, code and test plans are examined when written, and major defects are corrected before later work builds on them.
    evidence: field
    source: nasa-std
  - problem: design-flaws-found-in-code
    how: A design can be inspected before any code is written from it.
    evidence: field
    source: nasa-std
  - problem: knowledge-silos
    how: NASA's standard says its meetings let team members learn about skills and areas of expertise outside their usual experience.
    evidence: field
    source: nasa-std
x-pb-does-not-solve:
  - problem: review-queues
    how: In a Lucent experiment, inspections that needed more coordination waited longer for their meeting, although the total interval did not differ significantly.
    evidence: field
    source: perry-2002
  - problem: user-needs-unknown
    how: It examines work that is already written. NASA's standard lets users of the system join a team, which is not a study of their needs.
    evidence: reading
    source: nasa-std
x-pb-fit:
  - when: { cost-of-late-change: high }
    effect: fits
    why: A defect removed before release justifies more preparation when a late fix is expensive.
    evidence: reading
  - when: { audit: traceability-required }
    effect: fits
    why: Each inspection leaves records of defects, their severity and the verification of fixes.
    evidence: field
    source: nasa-std
  - when: { release-cadence: continuous }
    effect: strains
    why: A scheduled meeting for each change adds days of waiting to work meant to ship the same day.
    evidence: reading
  - when: { who-writes-code: mostly-agents }
    effect: strains
    why: Agents can produce work faster than several people can prepare at a careful reading rate.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2026 position paper argues that coding agents make human code review redundant. It is an argument and presents no new study.
  source: monperrus-2026
x-pb-sources:
  - key: nasa-std
    title: "NASA-STD-8739.9, Software Formal Inspections Standard"
    author: [NASA]
    year: 2013
    url: https://ntrs.nasa.gov/api/citations/20180004877/downloads/20180004877.pdf
    kind: primary
    accessed: 2026-12-27
  - key: nasa-status
    title: Software Formal Inspections Standard
    author: [NASA]
    year: n.d.
    url: https://standards.nasa.gov/standard/nasa/nasa-std-87399
    kind: primary
    accessed: 2026-12-27
  - key: kelly-1992
    title: An Analysis of Defect Densities Found During Software Inspections
    author: [John C. Kelly, Joseph S. Sherif, Jonathan Hops]
    year: 1992
    url: https://ntrs.nasa.gov/api/citations/19920010193/downloads/19920010193.pdf
    kind: field
    accessed: 2026-12-27
  - key: bacchelli-2013
    title: Expectations, Outcomes, and Challenges of Modern Code Review
    author: [Alberto Bacchelli, Christian Bird]
    year: 2013
    url: https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ICSE202013-codereview.pdf
    kind: field
    accessed: 2026-12-27
  - key: perry-2002
    title: Reducing Inspection Interval in Large-Scale Software Development
    author: [Dewayne E. Perry, Adam Porter, Michael W. Wade, Lawrence G. Votta, James Perpich]
    year: 2002
    url: https://www.cs.umd.edu/users/aporter/Docs/tse2002.pdf
    kind: field
    accessed: 2026-12-27
  - key: monperrus-2026
    title: "The End of Code Review: Coding Agents Supersede Human Inspection"
    author: [Martin Monperrus]
    year: 2026
    url: https://arxiv.org/abs/2606.13175
    kind: commentary
    accessed: 2026-12-27
x-pb-kit: fagan-inspection
x-pb-reviewed: 2026-12-27
---
Fagan inspection takes its name from Michael Fagan, who in 1976 formalized a highly structured review of code, done line by line by a group in extended meetings.[^bacchelli-2013] Fagan's paper itself is not among the sources of this page. The staged procedure below is NASA's formal inspection standard, which names the paper only among its reference documents and does not call the procedure Fagan's.[^nasa-std]

## At a glance

![Three lanes, author, moderator and inspectors, crossed by six numbered stages from planning to follow-up: the work passes an entry check to the moderator, inspectors send defects ahead of a meeting of about two hours, the author reworks, and a dashed arrow returns to planning if the moderator orders re-inspection](fagan-inspection.svg)

Time runs from left to right, and each lane is a role. Planning starts with the moderator's check that the work meets the entry criteria. An optional overview briefs the group, the inspectors prepare alone and send the moderator their defects and questions at least a work day ahead, and everyone meets. The author then reworks, the moderator follows up, and the moderator may order a re-inspection. The figure leaves out an optional "third hour" for discussing solutions. **Our reading:** the arc marks a wait, because the meeting is where defects are recorded and the decision on re-inspection is made.

## Words used here

| Word | What it means here |
|---|---|
| Work product | The output of a task.[^nasa-std] **Our reading:** for example requirements, a design or code. |
| Defect | Anything in the work found to be incomplete or incorrect against its requirements, expectations or standards.[^nasa-std] **Our reading:** it includes faults in documents, before any software runs. |
| Moderator | The person who leads an inspection: plans it, facilitates the meeting and collects the measurements.[^nasa-std] |
| Reader | The participant who describes the work to the other inspectors during the meeting.[^nasa-std] **Our reading:** it is a role in the room, not anyone who reads the document. |

## Where it comes from

Bacchelli and Bird write that in 1976 Fagan formalized a highly structured process for reviewing code, based on line-by-line group reviews in extended meetings.[^bacchelli-2013] A Jet Propulsion Laboratory (JPL) paper calls the technique's original introduction an IBM one. JPL tailored Fagan's process in 1987, kept its fundamental rules, and added a "third hour" for discussing solutions. The paper describes software inspection in six steps, from planning to follow-up, and calls Fagan's article one of the best fundamental descriptions of the process.[^kelly-1992]

NASA-STD-8739.9, approved in 2013, has stages for planning, overview, preparation, inspection meeting, rework and follow-up, plus an optional third hour and re-inspection when needed. It requires at least three people, with the roles of author, moderator, reader and recorder. One person may hold more than one role, but the author may not be moderator or reader.[^nasa-std] NASA's standards site lists it as inactive.[^nasa-status] This page uses it as a description of one inspection method.

## What it solves

- **Defects that travel downstream.** The standard applies inspection to work products such as requirements, designs, code and test plans, and has major defects corrected before they spread to later products.[^nasa-std]
- **Fixes left to testing.** JPL reports an average of 1.1 hours to find a defect by inspection and 0.5 hours to repair and verify it, against 5 to 17 hours that a recent JPL project reported for fixing a defect during formal testing.[^kelly-1992]
- **Knowledge held by the author.** The standard gives learning about skills and areas of expertise outside the members' usual experience as a benefit of the meetings.[^nasa-std]

## What it does not solve

- **The wait.** In an 18-month experiment on a development project at Lucent, inspections that needed more coordination had longer intervals before the meeting, although total interval showed no significant difference.[^perry-2002]
- **Our reading:** it does not tell you whether the right thing was specified. Inspectors compare work with what is written and with their own judgment. NASA's standard does let users of the system join a team.[^nasa-std]
- **Our reading:** nobody runs the software during an inspection. Testing is still needed for behavior that reading does not reveal, such as timing and load.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A late fix is very expensive | fits | **Our reading:** removing a defect before release repays careful preparation. |
| Auditors need proof of review | fits | Defects, severities and verification of major fixes are recorded.[^nasa-std] |
| Changes ship many times a day | strains | **Our reading:** a scheduled meeting per change adds waiting that a tool-based review can avoid. |
| Agents write most of the code | strains | **Our reading:** the volume can exceed what several people can prepare at a careful rate. |

## Strengths and weaknesses

- **Strength:** the procedure can be measured. JPL analyzed 203 inspections from five projects and found higher defect densities in requirements inspections than in code inspections.[^kelly-1992]
- **Weakness:** it takes staff time. The JPL average was 5.2 participants and 27.7 staff hours for 35.4 pages, a cost per defect that the authors call low.[^kelly-1992]
- **Our reading:** those figures come from one organization's projects between 1987 and 1990. They are not a benchmark for another team.

The meeting itself is the disputed part. In the Lucent experiment, adding process structure such as more teams had no significant effect on effectiveness. Another experiment the paper reports, with 21 graduate students and 27 professionals, found that inspections without meetings found more defects than inspections with them.[^perry-2002] The same paper reports that one reviewer was less effective than two, and two were as effective as four.[^perry-2002]

## How it goes wrong

- **Reading too fast.** JPL found that defect density fell as one inspection covered more pages.[^kelly-1992] The standard suggests starting maximum rates, such as 10 pages an hour for source code.[^nasa-std]
- **Meetings that run long.** The standard aims at about two hours because teams find much less after that.[^nasa-std]
- **Arriving unprepared.** The moderator may reschedule the meeting or exclude an inspector who has not prepared.[^nasa-std]
- **Fixing in the meeting.** The standard tells the team to discuss technical defects and generally to avoid discussing fixes.[^nasa-std]
- **Judging people with the data.** The standard limits the data to project management, quality and process improvement, excludes personnel evaluation, and bars managers from moderating.[^nasa-std]
- **Our reading:** the ceremony stays and the preparation goes. The meeting then becomes the first time anyone reads the work.

## How to adopt it

Steps 3 to 5 lean on NASA's standard. Steps 1, 2 and 6 are our reading of how to begin and how to judge the result.

1. Pick one kind of work where a late defect hurts most, such as interface requirements.
2. Write its entry criteria, exit criteria and a short checklist.
3. Train a moderator who is not the author and does not manage the author.[^nasa-std]
4. Form a team of three to six, author and moderator included, and keep the meeting within two hours.[^nasa-std]
5. Record each defect with a severity, and have the moderator verify the major fixes.[^nasa-std]
6. After ten inspections, compare the defects found with the hours spent, and decide where it pays.

## How it relates

[Pull request review](pull-request-review.md) is the lighter relative: it is asynchronous and tool-based. Bacchelli and Bird describe such modern code review as informal, in contrast to Fagan's inspections.[^bacchelli-2013] [Cleanroom Software Engineering](cleanroom-software-engineering.md) also checks work by human reasoning before execution. [Feature-Driven Development](feature-driven-development.md) puts design and code inspections into each feature's steps.

## What changes with AI

- A 2026 position paper argues that coding agents now make human code review redundant, and would reserve human approval for cases such as high-risk or regulated changes. It states that it presents no new empirical study.[^monperrus-2026]
- The same paper takes up objections, including blind spots shared between agents and prompt injection aimed at agent reviewers.[^monperrus-2026]
- **Our reading:** agents can prepare a checklist pass before people meet. People should still decide what the work is for and whether a finding matters.
- **Our reading:** where an inspection is kept, limit it to the few items where a mistake is costly, and keep the reading rate honest.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^nasa-std]: NASA (2013). [NASA-STD-8739.9, Software Formal Inspections Standard](https://ntrs.nasa.gov/api/citations/20180004877/downloads/20180004877.pdf). Primary source, accessed 2026-12-27.

[^nasa-status]: NASA (n.d.). [Software Formal Inspections Standard](https://standards.nasa.gov/standard/nasa/nasa-std-87399). Primary source, accessed 2026-12-27.

[^kelly-1992]: John C. Kelly, Joseph S. Sherif, Jonathan Hops (1992). [An Analysis of Defect Densities Found During Software Inspections](https://ntrs.nasa.gov/api/citations/19920010193/downloads/19920010193.pdf). Field study or report, accessed 2026-12-27.

[^bacchelli-2013]: Alberto Bacchelli, Christian Bird (2013). [Expectations, Outcomes, and Challenges of Modern Code Review](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ICSE202013-codereview.pdf). Field study or report, accessed 2026-12-27.

[^perry-2002]: Dewayne E. Perry, Adam Porter, Michael W. Wade, Lawrence G. Votta, James Perpich (2002). [Reducing Inspection Interval in Large-Scale Software Development](https://www.cs.umd.edu/users/aporter/Docs/tse2002.pdf). Field study or report, accessed 2026-12-27.

[^monperrus-2026]: Martin Monperrus (2026). [The End of Code Review: Coding Agents Supersede Human Inspection](https://arxiv.org/abs/2606.13175). Commentary, accessed 2026-12-27.
