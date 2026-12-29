# Scrum

`scrum` · framework · How a team runs

A framework in which a small team works in Sprints of one month or less and adapts from what each one shows.

* This page as Markdown: https://process-bible.koeda.me/processes/scrum.md
* Origin: Ken Schwaber, Jeff Sutherland, 1995
* Starter kit: [Starting Scrum](../kits/scrum.md)
* With AI (re-evaluated): The 2020 guide does not mention AI, and later unofficial work and field reports propose different changes.[^expansion]

## What people mean by it

The guide is strict: using only parts of Scrum is possible, but "the result is not Scrum".[^guide] Practice is wider. Interviews with 45 people from 30 companies found significant variations in how work is broken down, estimated and assigned, and in roles and artifacts. The authors claim that not every variation is misuse, and sort them into standard, necessary, contextual and clear deviations.[^masood-2020]

| What "we do Scrum" can mean | How to tell | What to expect |
|---|---|---|
| All of the framework in the guide | Every event happens and has an outcome, and the team picks its own work | What the guide describes[^guide] |
| Scrum with changes the team can explain | Someone can say what was changed, and why it suits this work | **Our reading:** the change may be sound. Ask what the dropped part was for, and what does that job now. |
| The meetings and the vocabulary | A lead assigns the tasks, or a manager decides how much goes into a Sprint | The study calls a lead who regularly assigns work, with no effort to move to self-assignment, a clear departure from Scrum[^masood-2020] |

**Our reading:** ask who decides how much goes into the next Sprint, and what the last Sprint Review changed. The answers say more than a list of meetings does.

## Words used here

| Word | What it means here |
|---|---|
| Sprint | An event of fixed length, one month or less, that contains all the other events. The next one starts as soon as the last ends.[^guide] **Our reading:** the word does not ask anyone to work faster. |
| Product Backlog | What the product still needs, listed in order. It is the only source of work for the team. It changes as the team learns.[^guide] |
| Increment | A usable step toward the Product Goal that works together with all earlier ones. A Sprint can create several.[^guide] |
| Definition of Done | A formal description of the quality an Increment must reach. Work that does not meet it is not part of the Increment.[^guide] |
| Accountability | What one of the three, Product Owner, Scrum Master or Developers, answers for.[^guide] **Our reading:** it is not a job title. |
| Developers | Everyone on the team who creates any part of the Increment,[^guide] so a tester or a designer is one too. |

## What it solves

- **A plan that cannot take in what was learned.** Each Sprint is planned when it starts, and the Product Backlog may be adjusted at the Sprint Review to meet new opportunities.[^guide]
- **Results seen too late.** At the Sprint Review the team and stakeholders inspect what was done and decide what to do next. The guide calls it a working session, not only a presentation.[^guide]
- **No habit of improvement.** The Retrospective ends each Sprint by asking how to raise quality and effectiveness.[^guide]

## What it does not solve

- **Engineering practice.** The guide says that various processes, techniques and methods can be employed within the framework.[^guide] **Our reading:** a team that adopts only the events can ship code that gets harder to change every Sprint. Testing, review and integration have to come from elsewhere.
- **Our reading:** it does not decide what is worth building. It gives the Product Owner the order of the backlog, and says little about how to study users.
- **Our reading:** date forecasts are left to you. The guide names burn-downs, burn-ups and cumulative flows as practices that exist, and says they do not replace empiricism.[^guide]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements keep changing | fits | Each Sprint replans from what was just learned.[^guide] |
| Mostly support and operations | strains | **Our reading:** urgent requests arrive mid-Sprint and compete with the Sprint Goal. |
| Many teams on one product | strains | **Our reading:** the teams share a Product Goal, Product Backlog, Product Owner and Definition of Done, and the guide says little about their day-to-day coordination. |
| Stakeholders appear only at milestones | strains | **Our reading:** without them the Review becomes a status meeting. |

## Strengths and weaknesses

- **Strength:** every Sprint has set events for inspection, which the guide uses to create regularity.[^guide]
- **Weakness:** the guide states that using only parts of Scrum is possible but the result is not Scrum.[^guide]
- **Our reading:** for two people, or for a queue of small requests, five events and three accountabilities are a lot of process to run.

A survey of 1,978 Scrum teams supports a model of what makes such a team effective. It names responsiveness, concern for stakeholders, continuous improvement, team autonomy and management support. Every team in the survey used Scrum, so it does not show that Scrum does better than another way of working.[^verwijs-2022]

## How to adopt it

**Our reading:** a team new to Scrum could begin with these six steps. The order is ours, and so are the Sprint length and the single change after the first Retrospective.

1. Name one Product Owner, one Scrum Master and the Developers.
2. Write one Product Goal and order a short Product Backlog toward it.
3. Pick a Sprint length of one or two weeks and keep it.
4. Agree on a Definition of Done that includes the tests and review you expect.
5. Invite the people who will use the result to the first Sprint Review.
6. End the first Sprint with a Retrospective and make one change.

## How it goes wrong

- **A lead hands out the tasks.** A study with 45 participants from 30 companies classed team leads assigning work on a regular basis, with no move toward self-assignment, as a clear departure from Scrum.[^masood-2020]
- **Someone other than the Developers sets the load.** The same study reports Product Owners, business consultants or project managers deciding how much work, and which, the team delivers in a Sprint.[^masood-2020]
- **The Review has no audience.** A paper built on 13 case studies reports that in three of them there were teams that never invited stakeholders to it.[^verwijs-2022]
- **Our reading:** the Sprint turns into a small waterfall, with testing squeezed into its last days. Splitting items until they can be finished within a few days avoids this.

The study of task assignment is limited to people who answered its call, and Reviews and Retrospectives are outside its scope. Its authors do not claim that the findings generalize.[^masood-2020]

## Problems it addresses

* `plan-cannot-change`: Every Sprint ends with an inspection that can change what is built next. (the proposer's own material)[^guide]
* `stakeholder-feedback-late`: The Sprint Review puts the result in front of stakeholders at least once a Sprint. (the proposer's own material)[^guide]
* `no-regular-improvement`: The Sprint Retrospective ends every Sprint with a look at how the team worked. (the proposer's own material)[^guide]

## Problems it is named as not solving

* `code-health-declines`: **Our reading:** It asks for a Definition of Done and names no engineering technique that would meet it.

## The rows the chooser weighs

* Fits `requirements=evolving`: The plan is remade every Sprint from what was just learned. (the proposer's own material)[^guide]
* Strains `work-type=maintenance-operations`: **Our reading:** Urgent requests arrive inside a Sprint and compete with its goal.
* Strains `team-count=many`: **Our reading:** Teams on one product share a goal, a backlog, an owner and a Definition of Done, and the guide says little about their day-to-day coordination.
* Strains `customer-access=milestones-only`: **Our reading:** A Sprint Review without stakeholders turns into a status report inside the team.

## Relations

* this derived-from [Lean](lean.md): The 2020 Scrum Guide says Scrum is founded on empiricism and lean thinking.
* [Capability Maturity Model Integration](capability-maturity-model-integration.md) used-with this: The CMMI Institute offers guidance on strengthening agile projects that use Scrum.
* [Crystal](crystal.md) used-with this: A 2002 review says Crystal allows practices from Scrum to replace some of its own.
* [Daily Scrum](daily-scrum.md) part-of this: It is one of the events the Scrum Guide defines.
* [Definition of Done](definition-of-done.md) part-of this: The Scrum Guide makes it the commitment for the Increment.
* [Definition of Ready](definition-of-ready.md) used-with this: Some Scrum teams add it; the Scrum Guide does not define it.
* [Design Thinking (d.school five modes)](design-thinking.md) used-with this: A 2021 study chapter maps design thinking techniques onto Scrum meetings.
* [Disciplined Agile](disciplined-agile.md) derived-from this: Its delivery life cycle extends the Scrum construction cycle with a start and a release phase.
* [DO-178C Software Considerations in Airborne Systems and Equipment Certification](do-178c-software-considerations-in-airborne-systems-and-equipment-certification.md) used-with this: The same preprint reports a Scrum framework, with added roles and independent testing, used for a DAL A autopilot project.
* [Dual-track agile](dual-track-agile.md) used-with this: Cagan wrote that Jeff Patton shared the term Dual-Track Scrum with him, and that he preferred it to Discovery Sprints.
* [Dynamic Systems Development Method](dynamic-systems-development-method.md) used-with this: A 2019 literature review says DSDM is designed to complement other agile approaches such as Scrum.
* [Extreme Programming](extreme-programming.md) alternative-to this: Fowler contrasts XP, which joins technical and management practices, with Scrum, which intentionally includes only management ones.
* [Human-centred design for interactive systems (ISO 9241-210)](human-centred-design-for-interactive-systems.md) used-with this: NIST writes that human-centred design works as part of other development lifecycles, agile ones among them.
* [ISO 26262-6 Product development at the software level](iso-26262-6-product-development-at-the-software-level.md) used-with this: A 2012 thesis reports that a company studying a steer-by-wire system worked in sprints, in a process that maps onto the V-model ISO 26262 refers to.
* [Kanban Method](kanban-method.md) used-with this: Kanban is added to a way of working already in place, and Scrum can be that way of working.
* [Large-Scale Scrum](large-scale-scrum.md) derived-from this: Its authors describe it as Scrum for a number of teams that build a single product together.
* [Lean UX](lean-ux.md) used-with this: Gothelf wrote that the 2021 third edition has a richer section on agile and UX, informed by the authors' work with scrum.org.
* [Manifesto for Agile Software Development](manifesto-for-agile-software-development.md) derived-from this: Its history names representatives of Scrum among those at the meeting that produced it.
* [Nexus](nexus.md) derived-from this: The guide uses Scrum as its building block and keeps its roles, while adding to its events and replacing the team Sprint Reviews with one Nexus Sprint Review.
* [PRINCE2](prince2.md) used-with this: Researchers have proposed running Scrum for delivery inside the PRINCE2 processes.
* [Product Backlog Refinement](product-backlog-refinement.md) part-of this: The Scrum Guide describes it as an ongoing activity and does not list it among the events.
* [Scaled Agile Framework](scaled-agile-framework.md) used-with this: Replying to a comment in 2011, Leffingwell wrote that about 95 percent of the teams he worked with used Scrum inside the train.
* [Scrum@Scale](scrum-at-scale.md) derived-from this: The guide scales the Scrum framework and keeps its accountabilities, events and artifacts.
* [Scrum of Scrums](scrum-of-scrums.md) used-with this: It adds a meeting across teams that each run Scrum.
* [Scrumban](scrumban.md) derived-from this: Ladas takes Scrum as the starting point and changes it step by step.
* [Shape Up](shape-up.md) alternative-to this: The announcement of the book says its publisher is not into Scrum and runs no development sprints.
* [Spotify Model](spotify-model.md) used-with this: The 2012 article calls a squad similar to a Scrum team, and some squads ran Scrum sprints.
* [Sprint Planning](sprint-planning.md) part-of this: It is one of the events the Scrum Guide defines.
* [Sprint Retrospective](sprint-retrospective.md) part-of this: It is one of the events the Scrum Guide defines.
* [Sprint Review](sprint-review.md) part-of this: It is one of the events the Scrum Guide defines.
* [Sprint](sprint.md) part-of this: The Sprint is the event that contains every other Scrum event.
* [V-Modell XT](v-modell-xt.md) used-with this: The 2.3 federal edition includes a Scrum flow for steering a contractor's software development.

## Comparisons, combinations and tools

* Comparison: [Scrum and the Kanban Method](../compare/scrum-vs-kanban-method.md)
* Combination: [Scrum with dual-track agile](../combine/scrum-with-dual-track-agile.md)
* Combination: [Scrum with Extreme Programming](../combine/scrum-with-extreme-programming.md)
* Combination: [Scrum with the Kanban Method](../combine/scrum-with-kanban-method.md)
* Combination: [V-model with Scrum](../combine/v-model-with-scrum.md)
* Tool: [Azure Boards processes (Basic, Agile, Scrum, CMMI)](../tools/azure-boards.md)

## Sources

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^masood-2020]: Zainab Masood, Rashina Hoda, Kelly Blincoe (2020). [Real World Scrum: A Grounded Theory of Variations in Practice](https://arxiv.org/abs/2103.15268). Field study or report, accessed 2026-12-26.

[^verwijs-2022]: Christiaan Verwijs, Daniel Russo (2022). [A Theory of Scrum Team Effectiveness](https://arxiv.org/abs/2105.12439). Field study or report, accessed 2026-12-26.

[^expansion]: John Coleman, Ralph Jocham, Jeff Sutherland (2026). [Scrum Guide Expanded (version 2026.1, not the official Scrum Guide)](https://scrumexpansion.org/scrum-guide-expanded/). Commentary, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
