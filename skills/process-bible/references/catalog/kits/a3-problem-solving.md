# Start A3 problem solving

One recurring problem on one sheet, with a coach, several drafts and a before and after on the same measure.

This page as Markdown: https://process-bible.koeda.me/start/a3-problem-solving.md

This kit starts [A3 problem solving](../processes/a3-problem-solving.md) with one problem, one author and one coach. What the kit takes from Art Smalley and others is cited on that page.

## Before you start

The second and third conditions are our reading.

- A problem that is hard or keeps coming back. Smalley says easy problems probably will not get a report, because the return does not warrant the effort.
- An author who can go and see the process, and time to run at least one experiment.
- A manager or mentor who will read drafts and ask questions for a few weeks.

## Smallest version

**Our reading:** one sheet with background, current condition, goal, root cause, countermeasures with who and when, a check and a follow-up. A sheet written once and filed is not the method. Smalley describes drafts discussed with a mentor, over several revisions.

## First day

**Our reading:** this order is ours.

1. Choose a narrow problem. Smalley lists too wide a first assignment among common mistakes.
2. Go and watch the process where the problem happens.
3. Fill in the left side of the [A3 sheet](a3-problem-solving.md#file-a3md) up to the current condition. Draw it: a process map or a chart, not paragraphs.
4. Ask the coach for a 30-minute slot, and use the [coaching questions](a3-problem-solving.md#file-coaching-questionsmd).

## First two weeks

**Our reading:** the steps in this section are ours.

1. Set a goal you can check, with a number and a date. An action is not a goal.
2. Trace the cause until you can test it. Check it against what you saw.
3. Meet the coach on the second draft and the third.
4. Write countermeasures with a name and a date for each, and try the first.
5. Put the check date in the calendar, using the same measure as the current condition.

The check may fall after these two weeks. Standardize what worked, and start a follow-up for what did not.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [A3 sheet](a3-problem-solving.md#file-a3md): the sections in order, to print on A3 or keep as a file.
- [Coaching questions](a3-problem-solving.md#file-coaching-questionsmd): what the mentor asks of a draft.

## Signs it is working, signs it is not

**Our reading:** check these at the third draft.

| Working | Not working |
|---|---|
| The countermeasure changed during analysis | The solution was in the first draft and stayed |
| A reader can follow it in a few minutes | It is two pages of text |
| The check has a before and after | The check says "done" |
| The coach asks more than tells | The coach rewrites the sheet |

## What to add next

**Our reading:** add one when you need it.

- **Many small problems:** handle them with [Kaizen](../processes/kaizen.md), without a sheet.
- **Trials need more structure:** the [PDCA / PDSA cycle](../processes/pdca-pdsa-cycle.md).

## Hand it to your agent

Save the two templates into `docs/a3/` in your repository, then paste this to your coding agent.

```text
Draft an A3 for one recurring problem in this repository. Work in docs/a3/ with
a3.md (Background, Current condition, Goal, Root cause, Countermeasures with who
and when, Check, Follow-up) and coaching-questions.md. Keep existing files and
headings.

1. Read the README, CI configuration, change history and any issue or incident
   notes.
2. Pick one problem that the repository shows more than once, and copy a3.md to
   docs/a3/001-short-name.md. If nothing recurs, say so and stop.
3. Fill Background and Current condition from evidence only, with files, commits
   and counts. Add a small text diagram of the process.
4. In Root cause, list hypotheses and how to test each. Do not call one
   confirmed. Leave the goal, names, dates, Check and Follow-up as TODO.
5. Do not change code. Do not ask me questions. End with what a person has to go
   and see or decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: a3.md

```markdown
# A3: TODO (the problem, in one line)

Author: TODO · Coach: TODO · Draft: 1 · Date: TODO

## Background
Why this matters now: TODO

## Current condition
Sketch, chart or process map:

TODO

## Goal
Measure, from, to, by when: TODO

## Root cause
| Why does it happen? | How we checked it |
|---|---|
| TODO | TODO |

## Countermeasures
| What | Which cause | Who | By when |
|---|---|---|---|
| TODO | TODO | TODO | TODO |

## Check
| Measure | Before | After | Checked on |
|---|---|---|---|
| TODO | TODO | TODO | TODO |

## Follow-up
Standardize: TODO
Still open, and the next cycle: TODO
```

### File: coaching-questions.md

```markdown
# Questions for a draft

Ask; do not answer for the author.

1. What is the problem, and for whom?
2. What did you see yourself?
3. Where is the gap between the current condition and the goal?
4. Is the goal a result, or an action?
5. What shows that this is the cause? What else could it be?
6. Which cause does each countermeasure address?
7. When will you check, and with which measure?
8. What will you do if it does not move?
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
