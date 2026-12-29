# Design System Contribution Model

`design-system-contribution-model` · workflow · Many teams together

An agreed path by which people outside a design system's core team propose, build and get a change published.

* This page as Markdown: https://process-bible.koeda.me/processes/design-system-contribution-model.md
* Origin: Design system practitioners (no single author established), 2018
* Starter kit: [Start a design system contribution model](../kits/design-system-contribution-model.md)
* With AI (re-evaluated): A December 2025 post by Brad Frost describes AI that generates interfaces from a design system's own components.[^frost-2025]

## Words used here

| Word | What it means here |
|---|---|
| Design system | **Our reading:** a shared set of components, patterns and guidance that several product teams build from. |
| System team | **Our reading:** the people who run the design system, review what others send and publish it. |
| Contribution | **Our reading:** a component, pattern or fix that someone outside that team gets into the system, including the research and writing that go with it. |
| One-off | Work made for a single product, which stays outside the shared system.[^frost-2019] Frost calls it a "snowflake".[^frost-2019] |

## What it solves

- **The same component built many times.** Inviting service teams to add to patterns everyone can use can reduce duplication across departments.[^gov-2018]
- **Knowledge that sits with product teams.** Service teams in departments hold valuable knowledge about their users.[^gov-2018]
- **Not knowing what counts as good enough.** Published criteria say what a proposal and a finished contribution must show.[^gov-criteria]
- **A team that cannot find what it needs.** In Frost's process, a product team that cannot find a component contacts the system team. If new work is needed, they decide whether it is a one-off "snowflake" or part of the system.[^frost-2019]

GOV.UK wrote in 2023 that most major additions to its design system come from outside the team.[^gov-2023]

## What it does not solve

- **Our reading:** a published path does not by itself give people time or permission to contribute. Through user research, GOV.UK learned that people need time, confidence, motivation and permission, and most lack at least one.[^gov-2018]
- **Our reading:** it does not remove work from the central team. GOV.UK says its team needs to play an active role, helping with research, content design and accessible code.[^gov-2018]
- **Our reading:** the question of what belongs in the system stays open. Six of nine design system leaders in a 2022 study named the balance between customizability and standardization as a challenge.[^lamine]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many product teams share one system | fits | Each team has knowledge of its own users to add.[^gov-2018] |
| One team owns system and product | strains | **Our reading:** a formal proposal path adds steps and no new knowledge. |
| A product needs the component this week | strains | **Our reading:** review and release take longer than building it locally. Frost's process lets the product team own one-off work.[^frost-2019] |

## Strengths and weaknesses

- **Strength:** GOV.UK's 2018 authors report that the model was working well, though they still wanted improvements.[^gov-2018]
- **Weakness:** they called balancing quality against ease of contribution their toughest challenge, because each added check makes contributing harder.[^gov-2018]
- **Weakness:** one collaboration on a task list pattern took two years. Its account says work was not always fast because it had to fit around people's main roles.[^gov-tasklist]

A 2022 study interviewed leaders of nine company design systems. Many stressed building components bottom-up, from products that already exist. The study does not compare contribution models.[^lamine]

## How to adopt it

1. Write two short lists: what a proposal must show, and what a finished change must meet.[^gov-criteria]
2. Give one place to check for existing ideas and to add evidence before anyone designs anything.[^gov-propose]
3. When someone takes on work, agree its scope, timing and a contact on the system team.[^gov-develop]
4. Decide early whether a request is a one-off for one product or part of the system.[^frost-2019]
5. Say who reviews, how often, and what the possible outcomes are.[^gov-develop][^gov-2018]

## How it goes wrong

- **Waiting for proposals.** GOV.UK reported that waiting for teams to bring proposals did not always match what the community needed.[^gov-2023]
- **Teams work around the system.** Frost warns that product teams that cannot get what they need may hack styles, build one-offs or abandon the system.[^frost-2019]
- **A review turns into a breaking change.** The working group asked for a tag change to apply more widely. That made it a breaking change, which had to wait for version 5 of GOV.UK Frontend.[^gov-tasklist]
- **Our reading:** proposals collect in a backlog with no date and no answer. Watch for authors who stop asking.

## Problems it addresses

* `shared-practice-lost`: Teams add to one shared set of patterns, which GOV.UK says can reduce duplicated effort across departments. (a study or report)[^gov-2018]
* `outside-contributions`: Anyone can propose a component or pattern, and published criteria say what it has to meet. (a study or report)[^gov-propose]

## Problems it is named as not solving

* `review-queues`: **Our reading:** A finished contribution still waits for the system team to check it and vote.[^gov-develop]

## The rows the chooser weighs

* Fits `team-count=many`: Service teams across government hold knowledge about their users that a central team can draw on. (a study or report)[^gov-2018]
* Strains `team-count=one`: **Our reading:** With one team, the people who need a component are the people who maintain the system.

## Relations

* this used-with [Pull request review](pull-request-review.md): GOV.UK asks for contributed code to be ready to merge into GOV.UK Frontend, its code library.
* [DesignOps](designops.md) used-with this: At the Home Office the design system backlog is open to input, while design operations does most of the hard work on patterns and components.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^gov-2018]: Amy Hupe, Ignacia Orellana (2018). [Opening up the GOV.UK Design System for contributions](https://designnotes.blog.gov.uk/2018/09/26/opening-up-the-gov-uk-design-system-for-contributions/). Field study or report, accessed 2026-12-27.

[^gov-2023]: Chris Ballantine-Thomas (2023). [Iterating the GOV.UK Design System contribution model](https://designnotes.blog.gov.uk/2023/05/31/iterating-the-gov-uk-design-system-contribution-model/). Primary source, accessed 2026-12-27.

[^gov-tasklist]: Frankie Roberto (2023). [Working as a community to iterate the task list pattern](https://designnotes.blog.gov.uk/2023/12/15/working-as-a-community-to-iterate-the-task-list-pattern/). Field study or report, accessed 2026-12-27.

[^gov-propose]: GOV.UK Design System (n.d.). [Propose a component or pattern](https://design-system.service.gov.uk/community/propose-a-component-or-pattern/). Field study or report, accessed 2026-12-27.

[^gov-develop]: GOV.UK Design System (n.d.). [Develop a component or pattern](https://design-system.service.gov.uk/community/develop-a-component-or-pattern/). Primary source, accessed 2026-12-27.

[^gov-criteria]: GOV.UK Design System (n.d.). [Contribution criteria](https://design-system.service.gov.uk/community/contribution-criteria/). Primary source, accessed 2026-12-27.

[^frost-2019]: Brad Frost (2019). [A Design System Governance Process](https://bradfrost.com/blog/post/a-design-system-governance-process/). Commentary, accessed 2026-12-27.

[^lamine]: Yassine Lamine, Jinghui Cheng (2022). [Understanding and Supporting the Design Systems Practice](https://arxiv.org/abs/2205.10713). Field study or report, accessed 2026-12-27.

[^frost-2025]: Brad Frost (2025). [Agentic Design Systems in 2026](https://bradfrost.com/blog/post/agentic-design-systems-in-2026/). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
