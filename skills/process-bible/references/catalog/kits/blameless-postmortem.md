# Start blameless postmortems

Write down which events need a review, then run the first one on a past incident.

This page as Markdown: https://process-bible.koeda.me/start/blameless-postmortem.md

This kit starts the [blameless postmortem](../processes/blameless-postmortem.md) in one team. That page has the sources and the reasons.

## Before you start

**Our reading:** have these first.

- A manager who agrees in advance that nothing said in a review is used to judge a person.
- Time that can be spent on the actions that come out. A review with no time behind it produces a list nobody works on.
- A recent event that the people involved still remember.

## Smallest version

A written record of the incident, its impact, the actions taken, the root causes and the follow-ups, which is what Google's book defines. **Our reading:** add a discussion with the people involved, and an owner and a priority for every action.

## First day

**Our reading:** this order produces one reviewed document by the end of the day.

1. Agree which events need a review and write them at the top of [the postmortem template](blameless-postmortem.md#file-postmortemmd). Google's book gives user-visible downtime beyond a set threshold and any data loss as examples.
2. Choose one past event and a facilitator who was not involved.
3. Ask the people closest to it to draft the timeline from logs and chat.
4. Hold the discussion with [the facilitator's guide](blameless-postmortem.md#file-discussion-guidemd).
5. Give each action an owner and a priority, and put it where the team's other work is.
6. Save the document where other teams can find it.

## First two weeks

**Our reading:** work through these in order.

1. Ask someone who missed the discussion to review the write-up. Google's book says an unreviewed postmortem might as well never have existed.
2. Review the next event that meets your conditions within a week, while memory is fresh.
3. Look at the open actions at the team's weekly planning and close or drop each one on purpose.
4. Ask the people involved whether they held anything back, and change the format if they did.

Google's chapter says reviews cost time and effort and advises a trial period. **Our reading:** agree now on a date to judge the trial.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Postmortem](blameless-postmortem.md#file-postmortemmd): the record, from impact to follow-ups.
- [Facilitator's guide](blameless-postmortem.md#file-discussion-guidemd): the opening words and the questions.

## Signs it is working, signs it is not

**Our reading:** check these after the third review.

| Working | Not working |
|---|---|
| People report their own mistakes and near misses | Events are found out from someone else |
| Actions change a system, a check or a process | Actions say "be more careful" or "retrain" |
| Actions get closed | The same action appears in a second review |
| People outside the team read the documents | The document is filed and never opened |

## What to add next

**Our reading:** add one when the reviews show the need.

- **Actions pile up:** agree a share of each planning period for them.
- **The response itself was confused:** start [incident command](incident-command-system-for-software-incidents.md).
- **The same kind of failure keeps returning:** rehearse it in a [game day](disaster-recovery-testing-and-game-days.md).

## Hand it to your agent

Save the two templates into `docs/postmortems/` in your repository, then paste this to your coding agent. If other people can read the repository, keep the filled documents in a private place, because they can name people and show flaws that are not fixed yet.

```text
Set up blameless postmortem files for this repository. The templates are in
docs/postmortems/: postmortem.md and discussion-guide.md. If one is missing,
create it: a record of impact, timeline, actions taken, contributing causes and
follow-ups with an owner and a priority; a facilitator's guide whose questions
ask what people saw and why their actions made sense at the time.

1. Read the README, any changelog and the git log for reverts and hotfixes.
2. Create docs/postmortems/candidates.md: past events in the repository that may
   be worth a first review, each with the commit or file that shows it. Say that
   you cannot tell from the repository whether users were affected. If you find
   none, say so.
3. Do not write a postmortem, a cause or a person's name from commits alone.
4. Do not ask me questions. End with a list of what a person has to decide, such
   as which events need a review and who facilitates.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: discussion-guide.md

```markdown
# Facilitator's guide (60 minutes)

**Before:** the timeline is drafted. You were not involved in the event.

## Open (5 minutes)

Say: "We assume everyone did what made sense with what they knew. We are here to find what made it make sense."

## Walk the timeline (35 minutes)

At each step ask:

- What did you see?
- What did you think was going on?
- What did you do, and what did you expect?
- What made that the reasonable choice?
- What would you have needed to see?

When someone says "should have", ask what was visible at that moment.

## Actions (15 minutes)

For each contributing cause, ask what change to a system or process would help. Give each an owner and a priority.

## Close (5 minutes)

Ask whether anything was left unsaid, and say who will review the write-up.
```

### File: postmortem.md

```markdown
# Postmortem: TODO short name

We write this to learn how the system let it happen. Nobody is blamed here.

**We review any event where:** users saw downtime longer than TODO minutes, data was lost, or anyone on the team asks for a review.

- Date of the event:
- Authors:
- Facilitator:
- Status: draft / reviewed / actions closed

## Summary

Three or four sentences.

## Impact

Who was affected, for how long, and how we know.

## Timeline

| Time (with time zone) | What happened | What the people involved knew then |
|---|---|---|

## Actions taken during the incident

## Contributing causes

For each: what it was, and why it made sense at the time.

## What went well

## Where we were lucky

## Follow-ups

| Action | Changes which system or process | Owner | Priority | Done |
|---|---|---|---|---|

## Review

Read by:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
