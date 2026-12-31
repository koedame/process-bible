# Start a PDSA cycle

One small change with a written prediction, data collected while it runs, and a decision at the end.

This page as Markdown: https://process-bible.koeda.me/start/pdca-pdsa-cycle.md

This kit runs a first [PDSA cycle](../processes/pdca-pdsa-cycle.md) on a problem in work that repeats. The process page gives the sources.

## Before you start

**Our reading:** you need all three.

- Work that happens often enough to see a change within two weeks.
- Something you can count or time.
- Permission to try the change on a small scale.

## Smallest version

A change planned with a prediction, carried out, studied against the prediction, and then adopted, abandoned or run again. **Our reading:** without the written prediction, the study step has nothing to compare with.

## First day

The first three steps are the questions of the Model for Improvement by Langley, Nolan and Nolan.

1. Say what you are trying to accomplish.
2. Say how you will know that a change is an improvement.
3. Pick a change that could bring it.
4. Copy [cycle.md](pdca-pdsa-cycle.md#file-cyclemd) and fill in the plan, including what you predict.
5. **Our reading:** record the current value in [data.csv](pdca-pdsa-cycle/data.csv) before you change anything.

## First two weeks

**Our reading:** short cycles teach more than one long one.

1. Run the change on a small scale, such as one team or one day.
2. Add a data point at least daily, and note anything unexpected.
3. At the end date, compare the data with the prediction.
4. Adopt, abandon or run again, and write why.
5. Start the next cycle from what you learned.

Two reviews of healthcare projects found that many did not document repeated cycles or collect data often enough to guide them.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [cycle.md](pdca-pdsa-cycle.md#file-cyclemd): aim, measure, prediction, results and decision.
- [data.csv](pdca-pdsa-cycle/data.csv): one measurement per row.

## Signs it is working, signs it is not

**Our reading:** check at the end of the second cycle.

| Working | Not working |
|---|---|
| A prediction turned out wrong and you say so | Every cycle "succeeds" |
| The second plan uses the first result | Cycles are unrelated |
| Data points exist from before the change | Only an impression afterwards |
| A change was abandoned | The study step asks only whether the task was done |

## What to add next

**Our reading:** to work one problem through to its cause, see [A3 problem solving](../processes/a3-problem-solving.md). For a regular habit of small changes, see [Kaizen](../processes/kaizen.md).

## Hand it to your agent

Paste this with the problem in the last line.

```text
Set up a PDSA cycle for the problem in my last line.

1. Create docs/pdsa/cycle-1.md with the headings Aim, Measure, Change, Prediction,
   Small-scale test (who, where, from, until), What happened, Study, Decision (adopt,
   abandon or run again).
2. Create docs/pdsa/data.csv with the header date,cycle,phase,value,note, where phase is
   baseline or test.
3. Fill Aim, Measure, Change and Prediction with proposals marked "proposed". If the
   repository holds history that gives a baseline, add it to data.csv and say how you
   computed it. Never invent a measurement. Leave dates, people and results as TODO.
4. Do not ask me questions. End with what a person has to decide.

The problem:
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: cycle.md

```markdown
# PDSA cycle 1

## Plan

- **Aim:** (for example: reviews start within one working day)
- **Measure:** (hours from review request to first comment)
- **Change:** (two fixed review times a day)
- **Prediction:** (the median falls from 20 hours to under 8)
- **Test:** (who, where, from, until)

## Do

What happened, including anything unexpected.

## Study

Result against the prediction. Where did it differ, and why?

## Act

Adopt, abandon or run again, and the reason. What the next cycle tries.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
