# Fagan inspection

`fagan-inspection` · practice · Building it right

A staged peer review in which trained roles prepare alone, meet to record defects, and verify the fixes before the work moves on.

* This page as Markdown: https://process-bible.koeda.me/processes/fagan-inspection.md
* Origin: Michael E. Fagan, 1976
* Starter kit: [Start formal inspection](../kits/fagan-inspection.md)
* With AI (re-evaluated): A 2026 position paper argues that coding agents make human code review redundant. It is an argument and presents no new study.[^monperrus-2026]

## Words used here

| Word | What it means here |
|---|---|
| Work product | The output of a task.[^nasa-std] **Our reading:** for example requirements, a design or code. |
| Defect | Anything in the work found to be incomplete or incorrect against its requirements, expectations or standards.[^nasa-std] **Our reading:** it includes faults in documents, before any software runs. |
| Moderator | The person who leads an inspection: plans it, facilitates the meeting and collects the measurements.[^nasa-std] |
| Reader | The participant who describes the work to the other inspectors during the meeting.[^nasa-std] **Our reading:** it is a role in the room, not anyone who reads the document. |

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

## How to adopt it

Steps 3 to 5 lean on NASA's standard. Steps 1, 2 and 6 are our reading of how to begin and how to judge the result.

1. Pick one kind of work where a late defect hurts most, such as interface requirements.
2. Write its entry criteria, exit criteria and a short checklist.
3. Train a moderator who is not the author and does not manage the author.[^nasa-std]
4. Form a team of three to six, author and moderator included, and keep the meeting within two hours.[^nasa-std]
5. Record each defect with a severity, and have the moderator verify the major fixes.[^nasa-std]
6. After ten inspections, compare the defects found with the hours spent, and decide where it pays.

## How it goes wrong

- **Reading too fast.** JPL found that defect density fell as one inspection covered more pages.[^kelly-1992] The standard suggests starting maximum rates, such as 10 pages an hour for source code.[^nasa-std]
- **Meetings that run long.** The standard aims at about two hours because teams find much less after that.[^nasa-std]
- **Arriving unprepared.** The moderator may reschedule the meeting or exclude an inspector who has not prepared.[^nasa-std]
- **Fixing in the meeting.** The standard tells the team to discuss technical defects and generally to avoid discussing fixes.[^nasa-std]
- **Judging people with the data.** The standard limits the data to project management, quality and process improvement, excludes personnel evaluation, and bars managers from moderating.[^nasa-std]
- **Our reading:** the ceremony stays and the preparation goes. The meeting then becomes the first time anyone reads the work.

## Problems it addresses

* `defects-found-late`: Requirements, designs, code and test plans are examined when written, and major defects are corrected before later work builds on them. (a study or report)[^nasa-std]
* `design-flaws-found-in-code`: A design can be inspected before any code is written from it. (a study or report)[^nasa-std]
* `knowledge-silos`: NASA's standard says its meetings let team members learn about skills and areas of expertise outside their usual experience. (a study or report)[^nasa-std]

## Problems it is named as not solving

* `review-queues`: In a Lucent experiment, inspections that needed more coordination waited longer for their meeting, although the total interval did not differ significantly. (a study or report)[^perry-2002]
* `user-needs-unknown`: **Our reading:** It examines work that is already written. NASA's standard lets users of the system join a team, which is not a study of their needs.[^nasa-std]

## The rows the chooser weighs

* Fits `cost-of-late-change=high`: **Our reading:** A defect removed before release justifies more preparation when a late fix is expensive.
* Fits `audit=traceability-required`: Each inspection leaves records of defects, their severity and the verification of fixes. (a study or report)[^nasa-std]
* Strains `release-cadence=continuous`: **Our reading:** A scheduled meeting for each change adds days of waiting to work meant to ship the same day.
* Strains `who-writes-code=mostly-agents`: **Our reading:** Agents can produce work faster than several people can prepare at a careful reading rate.

## Relations

* this alternative-to [Pull request review](pull-request-review.md): A pull request is reviewed in a tool when a reviewer gets to it. An inspection as NASA's standard sets it out is a planned event with fixed roles and records.
* [Code review (modern code review)](code-review.md) alternative-to this: A 2018 Google study says code review in its modern form began as a less heavy substitute for code inspections.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^nasa-std]: NASA (2013). [NASA-STD-8739.9, Software Formal Inspections Standard](https://ntrs.nasa.gov/api/citations/20180004877/downloads/20180004877.pdf). Primary source, accessed 2026-12-27.

[^kelly-1992]: John C. Kelly, Joseph S. Sherif, Jonathan Hops (1992). [An Analysis of Defect Densities Found During Software Inspections](https://ntrs.nasa.gov/api/citations/19920010193/downloads/19920010193.pdf). Field study or report, accessed 2026-12-27.

[^perry-2002]: Dewayne E. Perry, Adam Porter, Michael W. Wade, Lawrence G. Votta, James Perpich (2002). [Reducing Inspection Interval in Large-Scale Software Development](https://www.cs.umd.edu/users/aporter/Docs/tse2002.pdf). Field study or report, accessed 2026-12-27.

[^monperrus-2026]: Martin Monperrus (2026). [The End of Code Review: Coding Agents Supersede Human Inspection](https://arxiv.org/abs/2606.13175). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
