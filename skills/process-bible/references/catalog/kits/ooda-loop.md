# Start using the OODA loop

Write down what your picture of the situation assumes, treat decisions as hypotheses and review what each action showed.

This page as Markdown: https://process-bible.koeda.me/start/ooda-loop.md

This kit starts the [OODA loop](../processes/ooda-loop.md) with one team facing a situation that keeps changing. The loop gives no fixed steps or meetings. What the kit takes from Boyd and from Chet Richards is cited on that page.

## Before you start

**Our reading:** all of these conditions are ours.

- The situation changes while you work on it, for example through competitors, users or incidents.
- The team can act and see a result within days.
- One person can change the written picture when an observation contradicts it.
- If every decision must be traceable, write each one down, including those the team would otherwise act on directly.

## Smallest version

Boyd's sketch has observation, orientation, decision and action, with feedback and with orientation shaping the rest. A circle of four steps is not enough: Richards writes that much of the loop's power is lost that way.

**Our reading:** keep a written picture of the situation with its assumptions and sources, a note of what each action was meant to test, and a review that can change the picture.

## First day

**Our reading:** this order and the timing are ours.

1. Fill in the [situation sheet](ooda-loop.md#file-situation-sheetmd) together. For each assumption, name where the observation behind it comes from.
2. Add at least one source from outside your own field, such as a support inbox or another team. Boyd asks for information from several domains.
3. Pick one decision that is open now. Write it in the [action log](ooda-loop.md#file-action-logmd) as a hypothesis, with the action that tests it.
4. Name one common action the team should be able to start without instructions, and agree when it starts.

## First two weeks

**Our reading:** the rhythm below is ours; Boyd sets none.

1. Act, and write what you saw next to the hypothesis.
2. Twice a week, spend 20 minutes on one question: which assumption on the sheet does the new information contradict?
3. Change the sheet when it is wrong. Date the change.
4. Practice the common action once, and note where people still waited for orders. Richards warns that implicit guidance does not suit everyone, so say explicitly what those people need.
5. At the end, try one new action you have not used before. Richards warns that a team which only drills its current actions becomes predictable.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Situation sheet](ooda-loop.md#file-situation-sheetmd): the picture, its assumptions and its sources.
- [Action log](ooda-loop.md#file-action-logmd): hypothesis, test, result and what changed.

## Signs it is working, signs it is not

**Our reading:** check these after two weeks.

| Working | Not working |
|---|---|
| The sheet has changed at least once because of something observed | The sheet is as written on day one |
| People say which assumption an action tests | Actions are a task list with new names |
| Routine situations are handled without a meeting | Everyone waits for one person to decide |
| Reviews add or change actions | The team only reports going faster |

## What to add next

**Our reading:** add one when the review shows the need.

- **Changes need a regular improvement cycle:** add the [PDCA / PDSA cycle](../processes/pdca-pdsa-cycle.md).
- **The picture misses where your components and competitors stand:** look at [Wardley Mapping](../processes/wardley-mapping.md).

## Hand it to your agent

Save the two templates into `docs/ooda/` in your repository, then paste this to your coding agent.

```text
Set up OODA loop working files for this repository in docs/ooda/:
situation-sheet.md (Situation; a table of Assumption, Observation behind it,
Source, Last checked) and action-log.md (a table of Date, Hypothesis, Action
that tests it, What we saw, What changed in the picture). Keep existing files
and their headings if they are there.

1. Read the README, the change history, the CI configuration and any TODO,
   issue or incident notes.
2. In situation-sheet.md, add up to six assumptions the repository shows the
   team is relying on. Give the file or commit for each as its source, and mark
   each "proposed". Write TODO for Last checked.
3. Under the table, list sources of observation outside the code that nobody has
   recorded here, such as users or support, as questions for the team.
4. Leave action-log.md with its header only. Do not invent decisions, results,
   people or dates.
5. Do not ask me questions. End with a list of what a person has to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: action-log.md

```markdown
# Action log

A decision is a hypothesis and the action is its test.

| Date | Hypothesis | Action that tests it | What we saw | What changed in the picture |
|---|---|---|---|---|
| TODO | TODO | TODO | TODO | TODO |

## Actions we start without instructions

| Action | Starts when | Last practiced |
|---|---|---|
| TODO | TODO | TODO |
```

### File: situation-sheet.md

```markdown
# Situation sheet

**Situation** (two or three sentences, as we understand it today): TODO

**Goal we are acting toward:** TODO

| Assumption | Observation behind it | Source | Last checked |
|---|---|---|---|
| TODO | TODO | TODO | TODO |
| TODO | TODO | TODO | TODO |

**Outside our field** (where else we look): TODO

**Would change our mind:** TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
