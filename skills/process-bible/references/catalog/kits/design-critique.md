# Start design critiques

A weekly 30-minute session on one piece of unfinished work, with a request form, a run sheet and notes.

This page as Markdown: https://process-bible.koeda.me/start/design-critique.md

The [design critique page](../processes/design-critique.md) has the reasons and the sources. This kit starts a standing critique in one team.

## Before you start

- Someone has unfinished design work and can still change it.
- The people in the room agree on the problem the design addresses. Sarah Gibbons of Nielsen Norman Group says that without this, feedback is subjective and baseless.
- **Our reading:** approval has its own step somewhere else. If the session can block the work, people bring it late and defend it.

## Smallest version

One piece of unfinished work, a stated objective, a presenter, and colleagues who say whether the work meets the objective. **Our reading:** a meeting that signs work off is a review, whatever its name.

## First day

**Our reading:** the order of these steps, and of the first two weeks, is ours. Where a step names a source, the point is theirs.

1. Ask one designer to present work that is not finished.
2. The presenter fills in [the request](design-critique.md#file-requestmd) and sends it out with the work beforehand, as Gibbons advises.
3. Name a facilitator and a note-taker.
4. Book 30 minutes, the length Gibbons suggests for a weekly round-robin.
5. Run it from [the run sheet](design-critique.md#file-run-sheetmd).
6. Send [the notes](design-critique.md#file-notesmd) the same day.

## First two weeks

Step 1 follows a post from the UK Government Digital Service, and steps 2 and 3 Sarah Gibbons of NN/g. What steps 4 and 5 ask you to do is our reading of the two accounts they mention.

1. Hold a second session on a fixed day and time.
2. Rotate the facilitator.
3. Ask a developer to join, so that feasibility is questioned while the design can still change.
4. At the start of the second session, the presenter says which notes they acted on and which they set aside. A government content team wrote that the writer stayed the authority and did not have to take any suggestion.
5. If you meet remotely, use one channel for talk and one place for notes. A UK Home Office team found that Slack, email and video at once felt overwhelming.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Critique request](design-critique.md#file-requestmd): users, objective, stage and the feedback wanted.
- [Run sheet](design-critique.md#file-run-sheetmd): a 30-minute session, step by step.
- [Notes](design-critique.md#file-notesmd): observations, open questions and actions.

## Signs it is working, signs it is not

**Our reading:** check these after the fourth session.

| Working | Not working |
|---|---|
| Comments name the objective or the user | Comments start with "I would" |
| Presenters bring rough work | Work arrives finished and polished |
| The presenter chooses what to change | The presenter leaves with a list of orders |
| People ask for the next slot | Slots are filled by asking several times |

## What to add next

- If the same inconsistency comes up across teams, look at a [design system contribution model](../processes/design-system-contribution-model.md).
- If nobody can say what users need, do research before the next critique.

## Hand it to your agent

Paste this into a coding agent in the repository where your team keeps its design documents.

```text
Set up files for a weekly design critique. Work only on files; do not push and do not send anything.

1. Read the README and any design documents to learn what the product is and who uses it.
2. Create docs/design-critique/request.md with the headings: presenter, date, users, objective of this design, stage, feedback wanted, feedback not wanted, link to the work.
3. Create docs/design-critique/run-sheet.md for 30 minutes: 5 minutes for the presenter to restate users, objective, stage and feedback wanted; 20 minutes going round so that everyone speaks, saying how a choice serves or misses the objective, including what works; 5 minutes to read back the notes. Roles: presenter, facilitator, note-taker. Suggestions are noted, not solved in the session. The session does not approve work.
4. Create docs/design-critique/notes.md with: date, work, observations (each tied to the objective), suggestions, open questions, actions with an owner.
5. Do not invent users, objectives or names; write TODO. Do not ask me questions. End by listing what I must decide, such as the day, the first presenter and the facilitator.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: notes.md

```markdown
# Critique notes

- **Date:**
- **Work:**
- **Presenter:**
- **Facilitator:**

## Observations

| What was seen | Objective or user it affects | Works or could improve |
|---|---|---|
| | | |

## Suggestions (not yet decided)

-

## Open questions

-

## Actions

| Action | Owner | By |
|---|---|---|
| | | |
```

### File: request.md

```markdown
# Critique request

- **Presenter:**
- **Date and time:**
- **Link to the work:**

## Users

Who will use this, and in what situation.

## Objective

What this design has to achieve, in one or two sentences.

## Stage

Sketch, wireframe, visual design or prototype. Say what is still open and what is already fixed.

## Feedback wanted

The one or two questions you want answered.

## Not now

Parts you know are unfinished and do not want comments on.
```

### File: run-sheet.md

```markdown
# Critique run sheet (30 minutes)

Roles: presenter, facilitator (keeps time, keeps comments on the objective), note-taker.

| Minutes | Step |
|---|---|
| 0-5 | The presenter restates users, objective, stage and the feedback wanted, then shows the work |
| 5-25 | Go round so that everyone speaks. Say what works and what could improve, and how it serves the objective |
| 25-30 | The note-taker reads back observations and open questions. The presenter says what happens next |

## Rules

- Comment on the work, not the person.
- Tie each comment to the objective or the user.
- Note a suggestion and move on. Do not design it in the room.
- This session does not approve anything.
- The presenter decides what to change.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
