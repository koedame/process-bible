# Start after action reviews

Pick one piece of work with a stated objective, and hold a short review as soon as it ends.

This page as Markdown: https://process-bible.koeda.me/start/after-action-review.md

This kit starts the [after action review](../processes/after-action-review.md) (AAR) in one team. That page has the sources and the limits of the evidence.

## Before you start

- A piece of work whose objective and plan someone can state. The discussion compares against them.
- A facilitator. NASA's guide says the facilitator helps the team learn the answers and does not supply them.
- Agreement that the review is not an evaluation of people. NASA and the World Health Organization both rule that out.
- **Our reading:** someone who can spend time on the actions that come out.

## Smallest version

NASA's guide lists eight steps. **Our reading:** the smallest version that is still a review keeps these.

- The people who took part, right after the activity.
- What was supposed to happen, what did happen, and why they differed, including what went well.
- Actions to repeat successes and correct shortfalls, written down.

## First day

**Our reading:** this order gets one review held and recorded in a day.

1. Choose an activity that ends today or ended in the last few days, such as a release, a migration or a customer demo.
2. Write its objective and plan at the top of the [record](after-action-review.md#file-recordmd) before anyone discusses results.
3. Name a facilitator and give them the [run sheet](after-action-review.md#file-run-sheetmd).
4. Invite those who did the work. Hold the review as soon as they are free.
5. Give each action an owner and a date, and put it where the team's other work is listed.

## First two weeks

**Our reading:** work through these in order.

1. Before the next similar piece of work, read the last record with the people about to do it.
2. Review that work when it ends, and check which earlier actions were done.
3. Close or drop each open action on purpose.
4. Ask a participant privately whether anything went unsaid, and change the run sheet if so.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Run sheet](after-action-review.md#file-run-sheetmd): the opening words and the questions in order.
- [Record](after-action-review.md#file-recordmd): objective, what happened, reasons and actions.

## Signs it is working, signs it is not

**Our reading:** check these after the third review.

| Working | Not working |
|---|---|
| People describe what they did without defending it | The talk turns to who was at fault |
| The record states the plan before the result | The plan is rebuilt to match what happened |
| Someone reads the last record before similar work | Records are filed and not opened |
| Actions get done | The same action appears in a third review |

## What to add next

**Our reading:** add one when the reviews show the need.

- **Serious incidents need a fuller record:** start the [blameless postmortem](../processes/blameless-postmortem.md).
- **The team wants to look at how it works over weeks:** hold a [sprint retrospective](../processes/sprint-retrospective.md) as well.
- **A large plan is coming:** run a [premortem](../processes/premortem.md) before it starts.

## Hand it to your agent

Save the two templates into `docs/aar/` in your repository, then paste this to your coding agent. If other people can read the repository, keep the filled records in a private place, because they hold what real people said and did.

```text
Set up after action review files for this repository. The templates are in
docs/aar/: run-sheet.md and record.md. If one is missing, create it: a run sheet
that asks what was supposed to happen, what did happen, why they differed
(including what went well) and what to repeat or correct; a record with those
headings and an action table with owner, date and done.

1. Read the README, any changelog and the recent git log and tags.
2. Create docs/aar/candidates.md with up to five recent pieces of work, such as a
   release or a migration, each with the commit, tag or file that shows it and
   any stated objective you can find. Write "no objective found" where there is
   none.
3. Do not fill in a record, name a cause or name a person. The participants do
   that in the review.
4. Do not ask me questions. End with a list of what a person has to decide, such
   as which piece of work to review and who facilitates.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: record.md

```markdown
# After action review: TODO name of the activity

- Date of the activity:
- Date of the review:
- Facilitator:
- Took part:

## What was supposed to happen

## What did happen

## Why they differed

## What went well, and why

## Actions

| Action | Repeat or correct | Owner | Date | Done |
|---|---|---|---|---|

## Read before

The next similar work, and who will read this first:
```

### File: run-sheet.md

```markdown
# After action review: run sheet

For the facilitator. Plan for 30 to 60 minutes.

## Opening, read aloud

"We are here to learn from this piece of work. This is not an evaluation of anyone. Everyone who took part has something to add, whatever their role. I will ask questions and write down what you say."

## Questions, in this order

1. What was supposed to happen? State the objective and the plan.
2. What did happen? Build it in time order.
3. Where did the two differ, and why?
4. What went well, and why?
5. What will we repeat? What will we correct?

## Closing

- Read the actions back. Each has one owner and a date.
- Say where the record will be kept and who reads it before the next similar work.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
