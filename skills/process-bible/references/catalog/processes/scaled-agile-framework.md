# Scaled Agile Framework

`scaled-agile-framework` · framework · Many teams together · also called SAFe

A published framework that puts many agile teams on one cadence, grouped into an Agile Release Train.

* This page as Markdown: https://process-bible.koeda.me/processes/scaled-agile-framework.md
* Origin: Dean Leffingwell, 2011
* Starter kit: [Start an Agile Release Train](../kits/scaled-agile-framework.md)
* With AI (no-change-reported): The sources read for this page do not discuss AI.[^leff-intro]

## Words used here

| Word | What it means here |
|---|---|
| Program | The level above a team, where several teams work toward one mission.[^leff-art] |
| Agile Release Train | The teams of a program working on a shared fixed cadence.[^leff-art] **Our reading:** despite the name, releases need not wait for the train. |
| Potentially Shippable Increment | Shortened to PSI. Each longer interval, of about eight to twelve weeks, ends in one or in a release.[^leff-art] |
| Program Increment | Shortened to PI. The longer interval itself, opened by a planning event. A study reports ten weeks of five sprints at one bank.[^tengstrand] |
| Iteration | A team's short cycle, also called a sprint, of two weeks in the figure.[^leff-art][^leff-bp] |
| Hardening sprint | A sprint that may close the longer interval, where applicable.[^leff-art] It is not meant to absorb work that was due earlier.[^leff-posts] |

## What it solves

- **Teams pulling in different directions.** The train aims to get the teams to a common mission and keep them there.[^leff-art]
- **Integration left to the end.** It brings continuous system integration to the program, with forced synchronization at the two-week points.[^leff-art]
- **No point to look at the whole.** A post recommends a workshop called Inspect and Adapt, with a program demo, a review and problem solving, at increment boundaries.[^leff-bp]

## What it does not solve

- **Problems with old systems.** A study at a large bank, which adopted a later version, found that complex, interdependent legacy systems made it hard to deliver customer value every sprint.[^tengstrand]
- **Resistance to change.** The same study reports that people were not used to change and that there was no support for managing it.[^tengstrand]
- **Our reading:** the train plans and integrates what it is given. Finding out what users need has to happen somewhere else.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| 5 to 15 agile teams with one mission | fits | Its author recommended the train for this size.[^leff-art] |
| One team | strains | **Our reading:** there is nothing above the team to coordinate. |
| Heavy external regulation | strains | A bank that adopted a later version lists regulation among its challenges.[^tengstrand] |
| Traceability required | fits | The author writes that in high assurance environments teams will probably finalize traceability artifacts in the hardening sprint.[^leff-posts] |
| Releases needed more often than the increment | fits | The cadence is for development; teams may release at any time, subject to quality and governance criteria.[^leff-art] |

## Strengths and weaknesses

- **Strength:** development synchronizes while release timing stays a separate choice.[^leff-art]
- **Weakness:** the literature review of a 2023 paper says some practitioners perceive the framework as complex, citing an opinion website.[^verwijs-2023]
- **Our reading:** the fixed increment makes dates visible to leadership, and it also makes a change of direction wait for the next planning.

A survey of 4,013 teams compared SAFe, LeSS, Scrum of Scrums, home-grown methods and no scaling. It found some differences in team effectiveness and stakeholder satisfaction, but too small to matter in practice. It is a cross-sectional survey and cannot show cause.[^verwijs-2023]

## How to adopt it

**Our reading:** these six steps are how we would start one train, using the cadence that Leffingwell described in 2011.[^leff-art]

1. Get each team working in short iterations before joining them into a train.
2. Pick the teams that share one product or mission.
3. Choose the increment length and plan the first one with all of them in the room.
4. Integrate the whole system at every two-week point, and demonstrate it.
5. Hold Inspect and Adapt at the end and change one thing about how the train works.
6. Decide release dates separately from the increment.

## How it goes wrong

- **The calendar becomes the release plan.** Some assume they may release only at increment boundaries, which Leffingwell calls a common misunderstanding.[^leff-art]
- **Hardening absorbs unfinished work.** He lists work that should have been done earlier and warns against deferring it to the hardening sprint.[^leff-posts]
- **Adherence replaces value.** A study of 13 large-scale implementations, of this and other frameworks, found progress often measured as how closely the framework was followed.[^conboy-2019]
- **Our reading:** planning events turn into reporting, and the teams stop changing the plan from what they learn.

## Problems it addresses

* `cross-team-dependencies`: The Agile Release Train puts the teams on one cadence and forces their work to synchronize at two-week points. (the proposer's own material)[^leff-art]
* `priorities-unaligned`: The train is meant to align teams to a common mission. (the proposer's own material)[^leff-art]

## Problems it is named as not solving

* `user-needs-unknown`: **Our reading:** The posts read for this page describe how teams plan and integrate, and give no method for studying users.

## The rows the chooser weighs

* Fits `team-count=many`: Its author recommended the train for 5 to 15 agile teams with one mission. (the proposer's own material)[^leff-art]
* Strains `team-count=one`: **Our reading:** A program level above a single team has nothing to coordinate.
* Fits `audit=traceability-required`: Its author writes that in high assurance environments teams will probably have to finalize traceability artifacts in the hardening sprint. (the proposer's own material)[^leff-posts]

## Relations

* this used-with [Scrum](scrum.md): Replying to a comment in 2011, Leffingwell wrote that about 95 percent of the teams he worked with used Scrum inside the train.
* [Disciplined Agile](disciplined-agile.md) alternative-to this: The authors call SAFe one set of process decisions that their framework can arrive at.
* [Large-Scale Scrum](large-scale-scrum.md) alternative-to this: It keeps one Product Owner and one backlog and adds no program level above the teams.
* [Nexus](nexus.md) reaction-to this: Schwaber said that the appearance of SAFe and DaD motivated him to write it.
* [Release train](release-train.md) confused-with this: The Agile Release Train of SAFe is a team of teams that shares a release schedule.

## Comparisons, combinations and tools

* Comparison: [SAFe, LeSS, Nexus and Scrum@Scale](../compare/scaling-scrum.md)

## Sources

[^leff-intro]: Dean Leffingwell (2011). [Introducing the Scaled Agile Framework](https://scalingsoftwareagility.wordpress.com/2011/10/23/introducing-the-scaled-agile-framework%E2%84%A2/). Primary source, accessed 2026-12-27.

[^leff-bp]: Dean Leffingwell (2011). [Scaled Agile Framework Big Picture Update](https://scalingsoftwareagility.wordpress.com/2011/10/21/scaled-agile-framework-big-picture-update/). Primary source, accessed 2026-12-27.

[^leff-art]: Dean Leffingwell (2011). [Scaling Software Agility, posts in the category Agile Release Train](https://scalingsoftwareagility.wordpress.com/category/agile-release-train/). Primary source, accessed 2026-12-27.

[^leff-posts]: Dean Leffingwell (2011). [Scaling Software Agility, posts in the category Scaled Agile Framework/Big Picture](https://scalingsoftwareagility.wordpress.com/category/scaled-agile-frameworkbig-picture/). Primary source, accessed 2026-12-27.

[^tengstrand]: Sara Nilsson Tengstrand, Piotr Tomaszewski, Markus Borg, Ronald Jabangwe (2021). [Challenges of Adopting SAFe in the Banking Industry, A Study Two Years after its Introduction](https://arxiv.org/abs/2104.13992). Field study or report, accessed 2026-12-27.

[^verwijs-2023]: Christiaan Verwijs, Daniel Russo (2023). [Do Agile Scaling Approaches Make A Difference? An Empirical Comparison of Team Effectiveness Across Popular Scaling Approaches](https://arxiv.org/abs/2310.06599). Field study or report, accessed 2026-12-27.

[^conboy-2019]: Kieran Conboy, Noel Carroll (2019). [Implementing Large-Scale Agile Frameworks: Challenges and Recommendations](https://arxiv.org/abs/1901.08130). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
