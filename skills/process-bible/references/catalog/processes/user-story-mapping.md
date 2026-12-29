# User Story Mapping

`user-story-mapping` · practice · Deciding what to build · also called Story mapping

Stories arranged by what users do, left to right and then downward in detail, and sliced across into releases.

* This page as Markdown: https://process-bible.koeda.me/processes/user-story-mapping.md
* Origin: Jeff Patton, 2005
* Starter kit: [User Story Mapping starter kit](../kits/user-story-mapping.md)
* With AI (re-evaluated): In 2026 Patton released a story mapping plugin for Claude and asked who shares understanding when Claude builds a map from a long document.[^plugin-2026]

## Words used here

| Word | What it means here |
|---|---|
| Activities | Groups of tasks that work together to support a common goal.[^quickref] |
| Backbone | The row of activities and tasks across the map, in the order you would tell what users do.[^backlog-2008][^quickref] It is not prioritized.[^backlog-2008] |
| Stories | The smaller details that hang below the backbone, the most necessary highest.[^backlog-2008] |
| Release | A group of stories, marked off by a line across the map.[^backlog-2008] A viable one covers the smallest number of tasks that lets the target users reach their goal.[^quickref] |

## What it solves

- **Losing the whole.** With the map on a wall or table, a team can walk it with users, stakeholders and developers, at a high level or in detail.[^backlog-2008]
- **Missing steps.** Patton reports that users often point out missing steps as he talks them through it.[^backlog-2008]
- **Tedious release choices.** The backbone is not prioritized. Stories move up and down under it, into one lane per release.[^backlog-2008]
- **A first release that does half a task.** The quick reference defines a viable release by "the smallest number of tasks that allow your specific target users to reach their goal".[^quickref]

## What it does not solve

- **A precise process model.** The quick reference says that for "the precision of a workflow model, flow chart, or UML model," a story map "isn't your best choice."[^quickref]
- **Our reading:** it does not tell you whether users want any of it. Patton walks the map with users,[^backlog-2008] but a team can fill one without having asked any.
- **Our reading:** sizing and forecasting need another practice.
- **Qualities that cut across tasks.** A master's thesis warns that a team mapping stories can overlook non-functional requirements such as performance and maintainability.[^lasitskaya-2022] The quick reference does say to start validating performance and scalability once a first working version exists.[^quickref]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new product | fits | **Our reading:** the whole can be laid out before the first release is cut. |
| Understanding is still changing | fits | The map evolves with what the team learns about users and the solution.[^quickref] |
| Mostly unrelated fixes and requests | strains | **Our reading:** they do not form one story to read across. |
| Users reachable only at milestones | strains | **Our reading:** no user is there to check the order or find the gaps while the map is built. |

For a few features added to a large product, Patton reports it has sometimes been hard to persuade people to map at all. In those cases he ranks the new features and builds a small map for each, perhaps with ten or so cards.[^backlog-2008]

## Strengths and weaknesses

- **Overview and detail on one surface.** Patton writes that while his projects run, the map becomes the sprint or iteration planning board, with the next stories marked on it.[^backlog-2008]
- **Strength:** in the thesis's case, a mobile app for a sports club taken as far as a tested clickable prototype, the author found mapping a more powerful way than a product requirement document to show the full picture for scoping. The author also judges the approach mostly suitable for small user-centric applications and startups.[^lasitskaya-2022]
- **Weakness:** the same author found the map hard to build from stories that were too detailed or too broad.[^lasitskaya-2022]
- **Our reading:** the thesis is one student's comparison on one app, and no software was developed. It does not show how mapping performs in a delivering team.[^lasitskaya-2022]

A case study from Diamond Light Source, a UK research facility, reports that a work package about five months behind schedule was one month behind after a two-month trial.[^basham-2017] The trial also freed the people from most other work and gave them their own room, besides adopting story mapping.[^basham-2017] **Our reading:** the recovery cannot be credited to the map alone.

## How to adopt it

1. Write a short brief: what the product or feature is, who uses it and why the organization wants it.[^quickref]
2. Lay out the activities and main tasks left to right, broad and shallow, starting with the most important user.[^quickref]
3. Break tasks down, look for variations and failures, have people who understand the users find holes, and have developers point out risky or expensive parts.[^quickref]
4. Draw lines for releases, and give each a target outcome and a measure.[^quickref]
5. Slice the first release again into three or more delivery phases, beginning with the simplest working version from end to end.[^quickref]
6. **Our reading:** keep the first session to one user goal, so that the group can finish walking it.

## How it goes wrong

- **Starting too low.** Lisa Crispin reports that in a first attempt her group started with user tasks and went on to the details of each screen before it had written down the user activities.[^crispin]
- **One person writes for everyone.** In the same session ten people did not split into small groups, and only the ScrumMaster got up to join Crispin, who wrote the notes. Crispin also did not walk the finished map with stakeholders.[^crispin]
- **Confusion can remain.** Her team felt it started the stories with a better shared understanding than it sometimes had, yet confusion about part of the underlying model still cost hours. Her teammates still thought mapping worth trying again.[^crispin]
- **Our reading:** the map is moved into a tracker as a list, and the order and grouping that made it useful are lost.

## Problems it addresses

* `flat-backlog-loses-big-picture`: Stories hang under the activities and tasks they belong to, so the map can be walked from start to finish. (the proposer's own material)[^backlog-2008]
* `goals-disconnected-from-features`: Each release slice is given named target outcomes. (the proposer's own material)[^quickref]
* `requirements-misread`: Patton uses stories and the map to build shared understanding, which he says shared documents alone do not give. (the proposer's own material)[^plugin-2026]

## Problems it is named as not solving

* `user-needs-unknown`: **Our reading:** A map can be filled from the team's own guesses, and nothing in its shape shows which cards anyone checked with a user.
* `dates-slip`: **Our reading:** A slice says what belongs together and gives no forecast of when it will be done.

## The rows the chooser weighs

* Fits `work-type=new-product`: **Our reading:** With no existing product, the map is a way to look for missing stories and to cut a first release.
* Fits `requirements=evolving`: The map changes as the team's understanding of users and the solution changes. (the proposer's own material)[^quickref]
* Strains `work-type=maintenance-operations`: **Our reading:** Unrelated small requests do not form one story that can be told from left to right.
* Strains `customer-access=milestones-only`: **Our reading:** The order of tasks and the gaps in it cannot be checked with a user while the map is being built.

## Relations

* this used-with [User Stories](user-stories.md): The cards on the map are user stories and the larger tasks they belong to.
* this used-with [Release Planning](release-planning.md): Lines across the map group stories into releases.
* [Continuous Discovery (Opportunity Solution Tree)](continuous-discovery.md) used-with this: Torres suggests story mapping to align a team on specific solutions.
* [Dual-track agile](dual-track-agile.md) used-with this: Our reading: a story map can keep what discovery changes in view for the whole team.
* [Example Mapping](example-mapping.md) used-with this: Tim Myerscough, on Mechanical Rock's blog, suggests story mapping or impact mapping for the bigger picture.
* [Impact Mapping](impact-mapping.md) used-with this: Adzic says impact maps can be combined with user story maps.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^backlog-2008]: Jeff Patton (2008). [The New User Story Backlog is a Map](https://jpattonassociates.com/the-new-backlog/). Primary source, accessed 2026-12-27.

[^quickref]: Comakers (2013). [Story Map Concepts (quick reference)](https://jpattonassociates.com/wp-content/uploads/2015/03/story_mapping.pdf). Primary source, accessed 2026-12-27.

[^plugin-2026]: Jeff Patton (2026). [I taught Claude to map my way, time will tell if I regret it](https://jpattonassociates.com/story-mapping-claude-plugin/). Primary source, accessed 2026-12-27.

[^crispin]: Lisa Crispin (2011). [Story Mapping the Wrong Way (experience report)](https://lisacrispin.com/wp-content/uploads/2020/03/Story-Mapping-the-Wrong-Way.pdf). Field study or report, accessed 2026-12-27.

[^basham-2017]: Mark Basham (2017). [Scaling up the software development process, a case study highlighting the complexities of large team software development](https://arxiv.org/abs/1703.00958). Field study or report, accessed 2026-12-27.

[^lasitskaya-2022]: Lizaveta Lasitskaya (2022). [The efficient way of building an MVP with user story-mapping technique (master's thesis, Tallinn University of Technology)](https://digikogu.taltech.ee/en/Download/d79a144e-d2e0-4f6c-a294-449d1cf0c4a7). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
