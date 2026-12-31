# Start Goal-Directed Design on one product

Observe users at work, write a small set of personas from what you saw, and derive requirements from their scenarios.

This page as Markdown: https://process-bible.koeda.me/start/goal-directed-design.md

This kit takes one product or one part of it from research to a first interaction framework with [Goal-Directed Design](../processes/goal-directed-design.md). What it takes from Kim Goodwin and others is cited on that page.

## Before you start

- You can observe and interview users where they work. Without that, the personas lose their basis.
- The business goals are written down. Goodwin warns that a product that serves only the personas' goals will not succeed.
- **Our reading:** design can run ahead of programming for at least the first part.

## Smallest version

Research with real users, at least one persona built from it, scenarios for that persona, the requirements they imply, and a sketched framework. **Our reading:** a persona written without research is not this method.

## First day

**Our reading:** this order gets the first visits booked.

1. Write the business goals and the product's limits on one page.
2. List the kinds of people who use it or will, and how they differ in what they do.
3. Arrange visits to a few of each kind.
4. Prepare the [interview and observation guide](goal-directed-design.md#file-interviewmd).
5. Decide who is the second person. At Cooper, an interaction designer worked with a design communicator, who described the design and questioned it.

## First two weeks

Goodwin says research for a simple product may need only a few days, and in many cases under a month for a complex enterprise application. **Our reading:** do not cut it to fit two weeks.

1. Visit users at work. Note behavior and goals, in their words where you can.
2. Find patterns across people. Write a small set of [personas](goal-directed-design.md#file-personamd). Do not copy one real person.
3. **Our reading:** choose which persona you design for first.
4. Write [scenarios](goal-directed-design.md#file-scenariomd) in which that persona reaches a goal, and list the requirements.
5. Sketch the interaction framework: the main screens and the movement between them.
6. Refine with more detailed scenarios, with developers involved, and stay to answer what the design did not foresee.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the layouts and questions in these templates are ours.

- [Interview and observation guide](goal-directed-design.md#file-interviewmd)
- [Persona](goal-directed-design.md#file-personamd)
- [Scenario and requirements](goal-directed-design.md#file-scenariomd)

## Signs it is working, signs it is not

**Our reading:** check at the next planning meeting.

| Working | Not working |
|---|---|
| Each persona traces to people the team met | Nobody can say where a trait came from |
| A backlog item names a persona and a goal | The old feature list goes on unchanged |
| A feature was dropped because it helped no goal | Every request is added |
| Developers ask the designer questions | The design arrives as a document and is never discussed |

## What to add next

- **The design has problems you cannot see on paper:** test it with users, for example with the [RITE Method](../processes/rite-method.md).
- **You do not know whether anyone will pay:** test demand separately, since the accounts of this method that the page cites give no such test.
- **The work itself should change:** read about [Contextual Design](../processes/contextual-design.md), which models the work and redesigns it.

## Hand it to your agent

Save the three templates into `docs/goal-directed-design/`, add your visit notes to `docs/goal-directed-design/notes/`, then paste this. Keep the filled interview and visit notes where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
We are applying Goal-Directed Design. The templates are in docs/goal-directed-design/:
interview.md, persona.md and scenario.md. Visit notes are in
docs/goal-directed-design/notes/.

1. Read the README, the product's code or docs, and the notes.
2. If there are no notes, do not write any persona or scenario. Instead adapt
   interview.md to this product, and write visit-plan.md listing the kinds of users
   to visit, each marked "assumed", with the file that suggested it.
3. If there are notes, group behaviors and goals across people. Write persona drafts
   from persona.md. After each trait, cite the note file. Remove any trait with no
   note. Do not base a persona on a single person.
4. Never invent a user, a quote or an observation.
5. Do not ask me questions. End with what a person has to do or decide next.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: interview.md

```markdown
# Interview and observation guide

Visit the person where they work. Ask them to do real tasks while you watch.

**Visit:** ______________ **Date:** ______________ **Kind of user:** ______________

## Ask

- What are you responsible for? What does a good day look like?
- Show me the last time you did this. What started it?
- Which tools do you use, and what do you keep outside them?
- What do you do when it goes wrong?
- What frustrates you about it?

## Watch for

- Order of tasks, interruptions, workarounds, paper notes, who they ask

## Record

| Observed behavior | What they are trying to achieve | Their words |
|---|---|---|
| | | |
```

### File: persona.md

```markdown
# Persona: [name]

**Role:** ______________
**Built from:** visits ______________ (more than one person)

## Goals

-

## Behaviors

| Behavior | Seen in visit |
|---|---|
| | |

## Tools and context

## Frustrations

## How this persona differs from the others

## Design for this persona first? yes / no, because ______________
```

### File: scenario.md

```markdown
# Scenario: [persona] wants to [goal]

**Persona:** ______________

## The story

[The persona's day up to the moment, then how they reach the goal with the product. Describe what they want and do, not buttons.]

## Requirements this implies

| Requirement | Persona goal it serves | Other source (business goal, regulation) |
|---|---|---|
| | | |

## Tasks we can remove

-

## Open questions
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
