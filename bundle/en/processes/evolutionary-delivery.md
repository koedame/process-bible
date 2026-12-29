---
type: Process
title: Evolutionary Delivery
description: Tom Gilb's way of delivering in small steps, each one measured against numeric goals before the next is chosen.
x-pb-id: evolutionary-delivery
x-pb-aliases: [Evo, Evolutionary project management]
x-pb-kind: lifecycle-model
x-pb-layer: whole-effort
x-pb-origin:
  by: [Tom Gilb]
  year: 1976
  source: larman-2003
x-pb-relations:
  - to: iterative-and-incremental-development
    type: implements
    note: A 2003 history of iterative and incremental development presents Gilb's work as one of its methods.
  - to: waterfall-model
    type: reaction-to
    note: In 1985 Gilb published a paper setting Evolutionary Delivery against the waterfall model.
  - to: pdca-pdsa-cycle
    type: derived-from
    note: Gilb's 2008 slides run each cycle as Plan, Do, Study, Act and paraphrase W. E. Deming.
x-pb-solves:
  - problem: plan-cannot-change
    how: Feedback from each delivered step changes the long-term plan, the requirements and the choice of the next step.
    evidence: origin
    source: gilb-2008
  - problem: stakeholder-feedback-late
    how: Every small step is delivered to stakeholders for real use.
    evidence: origin
    source: gilb-2008
  - problem: goals-disconnected-from-features
    how: It starts from a few critical goals with numeric levels and ranks steps by what they add to them for their cost.
    evidence: origin
    source: gilb-2008
  - problem: progress-invisible
    how: After each step the sponsors get estimates or measures for every goal and every budget.
    evidence: origin
    source: gilb-2008
x-pb-does-not-solve:
  - problem: code-health-declines
    how: It steers by goal levels and budgets, and a goal nobody wrote down for the code is not steered.
    evidence: reading
  - problem: unfinished-counted-done
    how: In one adopter's pilot, testing was at first sometimes postponed to start the next step, and some of it was never done.
    evidence: field
    source: johansen-2004
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: Feedback is used to modify requirements as the steps go.
    evidence: origin
    source: gilb-2008
  - when: { requirements: fixed-upfront }
    effect: strains
    why: Gilb's slides list stable requirements among seven items under which you do not need Evo, beside others such as no need for early deliveries.
    evidence: reading
    source: gilb-2008
  - when: { work-type: ongoing-product }
    effect: fits
    why: The existing system is the initial base that the steps change.
    evidence: origin
    source: gilb-2008
  - when: { customer-access: milestones-only }
    effect: strains
    why: An adopting company concluded that internal stakeholders help but some customer interaction is necessary.
    evidence: field
    source: johansen-2004
  - when: { cost-of-late-change: high }
    effect: strains
    why: Changing course after each step pays off only where a delivered step can still be altered or withdrawn.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: Gilb's 2008 slides are from before coding agents and do not discuss them.
  source: gilb-2008
x-pb-sources:
  - key: larman-2003
    title: "Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)"
    author: [Craig Larman, Victor R. Basili]
    year: 2003
    url: https://www.cs.umd.edu/~basili/publications/journals/J90.pdf
    kind: commentary
    accessed: 2026-12-27
  - key: gilb-2008
    title: "Evo: The Evolutionary Project Management Method: Practical Rules, Principles & Templates to Practice Evolutionary Project Management"
    author: [Tom Gilb]
    year: 2008
    url: https://www.accu.org/conf-docs/PDFs_2008/Gilb-Evo%20Tutorial%20%20for%20ACCU.ppt_compressed.pdf
    kind: primary
    accessed: 2026-12-27
  - key: johansen-2004
    title: "From Waterfall to Evolutionary Development (Evo) Or How to create faster, more user-friendly and more productive software"
    author: [Trond Johansen]
    year: 2004
    url: https://conference.eurospi.net/images/proceedings/EuroSPI2004-ISSN-NO-1503-416X.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: evolutionary-delivery
x-pb-reviewed: 2026-12-27
---
Evolutionary Delivery, or Evo, is Tom Gilb's way of running a project as a series of small steps that stakeholders put to real use. Goals are written as numbers first, each step is measured against them, and the result picks the next step.[^gilb-2008]

## At a glance

![Two time axes and a chart. A single delivery at the end has one long arc to its judgement. Evo has many short arcs, one per delivered step. Below, the measured level of a goal rises step by step toward a target line, and one failed step is dropped](evolutionary-delivery.svg)

Time runs from left to right. An arc starts where work is planned and ends where it is judged, so a wide arc means a long wait. With Evo, each step is delivered to stakeholders for real use and the feedback chooses the next one, so the arcs stay short.[^gilb-2008] The lower part shows one goal's measured level climbing toward the number set at the start. A step that does not work can be abandoned and the system taken back to its earlier state.[^gilb-2008]

## Words used here

| Word | What it means here |
|---|---|
| Step | A small delivery that stakeholders put to real use and that is measured against the goals.[^gilb-2008] **Our reading:** it is not an internal iteration or a demo. |
| Level | The value of a goal on its scale of measure, either as measured now or as the number to be reached.[^gilb-2008] |
| Budget | A limit on a scarce resource, such as time, people or money.[^gilb-2008] |

## Where it comes from

Gilb discussed what he called evolutionary project management in his 1976 book Software Metrics. A history of iterative development calls it the earliest book its authors could find with a clear discussion of iterative and incremental development. It also says Gilb began the practice in the early 1960s.[^larman-2003]

In 1985 he wrote a paper titled "Evolutionary Delivery versus the 'Waterfall Model'", which recommended delivering useful results to stakeholders frequently, such as every few weeks. His 1988 book Principles of Software Engineering Management had substantial chapters on iterative development, including Evo.[^larman-2003]

The description on this page follows Gilb's own tutorial slides from 2008, which are later than those books.[^gilb-2008]

## What it solves

- **A plan that cannot take in what was learned.** Feedback is used to modify long-term plans and requirements, and to decide the next step.[^gilb-2008]
- **Stakeholders who see the result too late.** Steps are delivered to stakeholders for real use, and Gilb advises increments of a week or less.[^gilb-2008]
- **Features with no link to a goal.** The project starts from the 5 to 20 most critical goals, each with a scale of measure and a final level. Steps with the most value for their cost generally come first.[^gilb-2008]
- **Sponsors with no measure of progress.** After each step the sponsors receive the best available estimates or measures for every goal and budget.[^gilb-2008]

## What it does not solve

- **Our reading:** it gives no rules for writing code. The slides say Evo improves maintenance culture, because you maintain at each step. They list regression testing among topics to agree with stakeholders, and show one adopter's week with test code and a code review. Testing, review and design upkeep still need their own practices.[^gilb-2008]
- **Skipped testing.** A company that piloted Evo reports that, at first, testing was sometimes postponed to start the next step. Some of the deferred tests were never done.[^johansen-2004]
- **Our reading:** the goals may still be wrong. The slides gather them from stakeholders and use feedback to modify requirements, but a wrong goal that nobody questions is still pursued step after step.[^gilb-2008]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements keep changing | fits | Feedback modifies requirements and plans as the steps go.[^gilb-2008] |
| Requirements are stable and fixed | strains | **Our reading:** less is gained. Gilb's slides list "no instability of requirements" among seven items under "You do not need Evo if", next to no pressure on resources and no need for early deliveries.[^gilb-2008] |
| An existing product | fits | The existing system is the initial base that the steps change.[^gilb-2008] |
| Customers are hard to reach | strains | One adopter concluded that internal stakeholders can give valuable feedback, but "some customer interaction is necessary".[^johansen-2004] |
| A delivered change is very costly to undo | strains | **Our reading:** the Act stage may abandon a step, which is only cheap when a delivered step can be taken back.[^gilb-2008] |

## Strengths and weaknesses

- **Our reading:** a single step can lose only so much. Gilb's draft rules ask that a step planned above 5% of a budget be split, or else be authorized by signature.[^gilb-2008]
- **Our reading:** another is the room the team gets. Gilb's policy lets it find its own process and design, and judges the project only on progress toward the goals against the budgets used.[^gilb-2008]
- **Weakness:** the goals have to be measurable. At first, people at the adopting company found some of this difficult: good requirements could be hard to define. So could measures that were practical to use and also measured real product qualities.[^johansen-2004]
- **Our reading:** delivering for real use every week assumes you can release safely. A team without that ability has to build it first.

FIRM, the adopting company, reports levels before and after for the release built with Evo. Its weekly steps went to a test server, where stakeholders gave feedback. In two of its examples, setting up a typical market research report fell from 65 minutes to 20, and granting users access to reports fell from 80 minutes to 5. The author says the effects were not measured statistically. The company started after a one-day course from Tom and Kai Gilb and a literature study.[^johansen-2004]

## How it goes wrong

- **Our reading:** watch the step size. The pilot chose one-week steps for practical reasons and states that this broke Evo's guideline of about 2% of the schedule per step. It reports no harm from this.[^johansen-2004]
- **Value does not fit the step.** The same account lists, among things found difficult at first, that it sometimes took more than a week to deliver something of value to the client.[^johansen-2004]
- **Testing slides to the next step.** One of the account's lessons was that Evo and the test process needed to be tied together more tightly.[^johansen-2004]
- **Our reading:** the steps become internal builds that no stakeholder uses. The plan still shows weekly steps, but nothing is learned from real use.

The adopting company also names two prerequisites for using Evo: an open architecture, and management support for changing the work process.[^johansen-2004]

## How to adopt it

1. Gather the few most critical goals from the key stakeholders.[^gilb-2008]
2. For each goal, write a scale of measure and the level you want to reach.[^gilb-2008]
3. Set about four budgets for your scarcest resources, such as time, people and money. Put goals and budgets on one page and agree them with the stakeholders.[^gilb-2008]
4. Pick the next step by expected value for its cost, and plan only that step in detail.[^gilb-2008]
5. Deliver it to real stakeholders in a week or less.[^gilb-2008]
6. Measure, report, then adopt the change, abandon it, or run the cycle again, perhaps under different conditions.[^gilb-2008]

## How it relates

Evo is one of the older members of [iterative and incremental development](iterative-and-incremental-development.md).[^larman-2003] What sets it apart there is that goals are quantified and results are measured after each short, time-boxed iteration, with frequent delivery.[^larman-2003]

Gilb set it against the [waterfall model](waterfall-model.md).[^larman-2003] Its cycle follows the [PDCA / PDSA cycle](pdca-pdsa-cycle.md), with a passage paraphrased from W. E. Deming.[^gilb-2008]

**Our reading:** do not confuse it with [evolutionary prototyping](evolutionary-prototyping.md). Evo requires delivery for real use and measurement against numeric goals, and a growing prototype may have neither.

## What changes with AI

- **Our reading:** Gilb's 2008 slides and the 2004 field report predate coding agents, so they test none of what follows.[^gilb-2008][^johansen-2004]
- **Our reading:** if agents make a step cheap to build, the limit moves to delivering it, getting stakeholders to try it and measuring the result. Those are the parts Evo already asks you to plan.
- **Our reading:** numeric goals are a useful brief for an agent. An agent can also meet a number while missing its point, so people should still watch real use.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^larman-2003]: Craig Larman, Victor R. Basili (2003). [Iterative and Incremental Development: A Brief History (IEEE Computer, June 2003)](https://www.cs.umd.edu/~basili/publications/journals/J90.pdf). Commentary, accessed 2026-12-27.

[^gilb-2008]: Tom Gilb (2008). [Evo: The Evolutionary Project Management Method: Practical Rules, Principles & Templates to Practice Evolutionary Project Management](https://www.accu.org/conf-docs/PDFs_2008/Gilb-Evo%20Tutorial%20%20for%20ACCU.ppt_compressed.pdf). Primary source, accessed 2026-12-27.

[^johansen-2004]: Trond Johansen (2004). [From Waterfall to Evolutionary Development (Evo) Or How to create faster, more user-friendly and more productive software](https://conference.eurospi.net/images/proceedings/EuroSPI2004-ISSN-NO-1503-416X.pdf). Field study or report, accessed 2026-12-27.
