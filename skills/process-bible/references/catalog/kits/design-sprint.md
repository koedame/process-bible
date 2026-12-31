# Run your first Design Sprint

Five blocked days from a mapped problem to five customer interviews about a prototype.

This page as Markdown: https://process-bible.koeda.me/start/design-sprint.md

This kit is a checklist for one sprint, following the authors' public guide as cited on the [Design Sprint page](../processes/design-sprint.md). Read the guide itself before you facilitate.

## Before you start

- A challenge big enough for five days: high stakes, too little time, or a team that is stuck.
- A Decider who takes part, or names a delegate who can.
- A team of seven or fewer with different skills, a facilitator, and five full days blocked.
- Some knowledge of the users, their context and their requirements. A course study cited on the page says to do that research before the sprint.
- **Our reading:** nobody on the team is on urgent support that week.

## Smallest version

Five days: map, sketch, decide, prototype, test with five target customers. The authors say first-time teams in particular need all five days. **Our reading:** without customers on Friday, you have held a workshop.

## First day

"First day" here is the preparation, before the sprint's Monday. These four preparations are our reading.

1. Write the challenge in one sentence and get the Decider's yes.
2. Block the five days in every calendar and book one room.
3. Ask two or three people who know the problem to speak on Monday.
4. Decide who recruits customers, and what makes someone a target customer.

## First two weeks

Follow [week.md](design-sprint.md#file-weekmd). In order:

1. Before the week: gather what is known about users.
2. Monday: set a long-term goal, list the questions, map the problem, hear experts, choose a target.
3. Tuesday: look at existing solutions, sketch alone, start recruiting customers.
4. Wednesday: critique the sketches, let the Decider choose, draw a storyboard.
5. Thursday: build the prototype, do a trial run, write the [interview script](design-sprint.md#file-interviewmd).
6. Friday: interview five customers while the team watches, fill the [scorecard](design-sprint/scorecard.csv), record the next step.
7. **Our reading:** the week after, act on that step: another prototype, the real build, or stop.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the wording of the interview script and the checklist is ours, not the authors'.

- [week.md](design-sprint.md#file-weekmd): each day's output as a checklist.
- [interview.md](design-sprint.md#file-interviewmd): the Friday script.
- [scorecard.csv](design-sprint/scorecard.csv): one row per customer and question.

## Signs it is working, signs it is not

The Wednesday choice and Friday's answers follow the authors' guide, and in the company case Mazin Housin reports, someone suggested skipping to a plan. The other signs are our reading.

| Working | Not working |
|---|---|
| The Decider chooses on Wednesday | Decisions reopen on Thursday |
| Monday's questions get answers on Friday | The Decider's choice is reported as the result |
| People know their roles by the second day | Participants propose skipping to a plan |
| The prototype is discarded | The prototype is treated as half-built software |

## What to add next

**Our reading:** a routine for talking to users between sprints, such as [Continuous Discovery](../processes/continuous-discovery.md). The sprint is one week on one challenge.

## Hand it to your agent

Copy the three templates into `docs/sprint/`, write the challenge and the Decider in `week.md`, then paste this. Sketching, deciding and interviewing stay with people. Keep the filled interview notes and scorecards where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
Help us prepare a Design Sprint in docs/sprint/.

1. Read week.md, interview.md and scorecard.csv. If the challenge or the Decider is empty, ask me and stop.
2. Write docs/sprint/background.md: what this repository already says about the users, the context
   and the requirements, each line with its file. Mark inferences as "assumption". List what is unknown.
3. In week.md, propose sprint questions under Monday, each starting "Can we..." or "Will they...",
   marked "proposed".
4. Do not choose the target, pick a solution, fill the scorecard or invent customer reactions.
5. List what a person must arrange before Monday.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: interview.md

```markdown
# Friday interview

1. Welcome. We are testing the prototype, not you. It is unfinished, and criticism helps.
2. About you: what do you do now when this comes up?
3. Open the prototype: what do you think this is? What is it for?
4. Task: try to do [the task]. Say what you are thinking as you go.
5. When they stop: what did you expect to happen?
6. Afterward: what would you use this for, if at all? What would stop you?
7. Thank them.

Observers write what the person did and said, not their own conclusions.
```

### File: week.md

```markdown
# Sprint week

- Challenge:
- Decider (or delegate):
- Facilitator:
- Team (seven or fewer):
- Room:

## Before

- [ ] Five full days blocked for everyone
- [ ] Notes on users, context and requirements collected
- [ ] Experts invited for Monday
- [ ] Recruiter named; target customer described

## Monday: map

- [ ] Long-term goal:
- [ ] Sprint questions:
- [ ] Map of the problem
- [ ] Experts heard
- [ ] Target customer and moment chosen:

## Tuesday: sketch

- [ ] Existing solutions looked at
- [ ] One sketch per person, made alone
- [ ] Customer recruiting started

## Wednesday: decide

- [ ] Sketches critiqued
- [ ] Decider chose:
- [ ] Storyboard drawn

## Thursday: prototype

- [ ] Prototype real enough to draw honest reactions
- [ ] Trial run done
- [ ] Interview script written
- [ ] Five customers confirmed

## Friday: test

- [ ] Five interviews, team watching
- [ ] Scorecard filled
- [ ] Next step recorded:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
