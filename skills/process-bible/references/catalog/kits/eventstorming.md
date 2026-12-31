# Start with a Big Picture EventStorming

Map one business flow as events on a long wall, with the people who know it and the people who have questions.

This page as Markdown: https://process-bible.koeda.me/start/eventstorming.md

This kit prepares and runs one Big Picture workshop of [EventStorming](../processes/eventstorming.md) on one business flow. What it takes from Brandolini, Avanscoperta and practitioners is cited on that page.

## Before you start

- People who know how the business works, and people with questions about it, can be in one room together. The official description also names key decision-makers.
- **Our reading:** someone has the standing to take a problem from the wall and act on it.
- There is a wall that can take 10 to 12 meters of paper, the length the official description gives for most business lines.
- The EventStorming site says that online delivery is not a good fit for a massive exploration. Meet in person if you can.

## Smallest version

One flow, on one wall, in one session. Participants write events in the past tense, such as "Ticket Sold", put them in time order, mark hot spots, and have someone tell the story aloud.

**Our reading:** without someone who knows the business, you are only drawing what the team already assumes. Process Modelling and Software Design, the other two formats, can wait.

## First day

**Our reading:** the first day is preparation, and this order settles who must come before the date is fixed.

1. Write the goal in one sentence, with a start and an end. "Orders placed through the webshop, end to end" is the kind of goal one practitioner advises.
2. List who holds answers and who holds questions on the [invitation sheet](eventstorming.md#file-invitationmd). The same practitioner prefers three business participants for each engineer.
3. Name a facilitator. **Our reading:** pick someone with no stake in how the flow turns out.
4. Book a room with a long wall for a full day, and get paper, plenty of notes and markers.
5. Send the invitation with the goal in it.

**Our reading:** a facilitator who has not run one should first try it for about 90 minutes on a flow everyone knows. The EventStorming site offers starter kits for such a practice run.

## First two weeks

### Before the workshop

**Our reading:** collect the questions people already have, and keep them off the wall until the session.

### The workshop

Follow the [run sheet](eventstorming.md#file-run-sheetmd). The steps follow the official description and Brandolini's book sample: everyone writes events at once, the group builds one timeline, hot spots mark conflicts and doubts, people and systems are added, a narrator walks through the story, and arrow voting shows where opinion gathers.

Two things to watch come from field reports. If people start solving a problem in front of the wall, park it as a hot spot and go back to writing. If the facilitator becomes the main participant, others do less.

### After it

**Our reading:** the second and third of these steps are ours.

1. Photograph the whole wall before anyone takes a note down.
2. Within two days, fill in the [outcome record](eventstorming.md#file-outcomemd): the chosen problem, its owner, the open questions and the words people used differently.
3. By the end of the second week, the owner reports the first step taken, and the guesses on the wall have someone to check them.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the layouts, the times and the facilitator's lines in these templates are ours.

- [Invitation sheet](eventstorming.md#file-invitationmd): goal, participants and room.
- [Run sheet](eventstorming.md#file-run-sheetmd): the steps of the day, in order.
- [Outcome record](eventstorming.md#file-outcomemd): what the wall led to.

## Signs it is working, signs it is not

**Our reading:** check these at the end of the workshop and again two weeks later.

| Working | Not working |
|---|---|
| Business participants write and move notes themselves | Engineers hold the pens |
| Two people find they use one word for different things | The wall repeats the current system's inbound and outbound flows |
| Hot spots name real disagreements | The wall has no hot spots |
| Someone owns the voted problem | A photo sits in a folder |

## What to add next

- **One part of the flow needs redesign:** run Process Modelling on it with a smaller, mixed team.
- **The team is about to build software:** draw [User Stories](../processes/user-stories.md) out of the model, or move to the Software Design format.
- **The question is which goal the work serves:** use [Impact Mapping](../processes/impact-mapping.md) before the next workshop.

## Hand it to your agent

Save the three templates into `docs/eventstorming/`, then paste this to your coding agent. People run the workshop; the agent prepares it from what the repository holds.

```text
Prepare a Big Picture EventStorming workshop for the product in this repository.
The templates are in docs/eventstorming/: invitation.md, run-sheet.md and outcome.md.
If one is missing, create it with these parts: invitation (goal, start and end of the
flow, people with answers, people with questions, facilitator, room, materials);
run sheet (chaotic exploration, timeline, hot spots, people and systems, narrated
walkthrough, arrow voting, photograph the wall); outcome (chosen problem, owner,
next step, open questions, words used differently).

1. Read the README, the code, the data model and any docs or issue files.
2. In invitation.md, propose one business flow with its start and end, and mark it
   "proposed". List the roles whose knowledge is needed. Leave names, date and room
   as TODO.
3. Add docs/eventstorming/questions.md: up to fifteen questions about that flow that
   the repository cannot answer, each with the file that raised it.
4. Leave outcome.md empty. Do not write a list of domain events for the wall: the
   participants do that.
5. Do not ask me questions. End with what a person has to decide or arrange.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: invitation.md

```markdown
# EventStorming invitation

**Flow:** from ______________ to ______________
**Goal of the day:** understand how ______________ happens now, and pick the problem to work on first.
**Date and time:** ______________
**Room:** ______________ (a wall for 10 to 12 m of paper)
**Facilitator:** ______________
**Owner of what we pick:** ______________

## Who comes

| Name | Brings answers about | Brings questions about |
|---|---|---|
| | | |

## To bring

- Paper roll and tape
- Sticky notes, many, in several colors, magenta for hot spots
- One marker per person
- Arrow-shaped notes or drawn arrows for voting

## Message to participants

We will put what happens in this flow on a wall, in order. Nothing to prepare. Come for the whole session. You will write and move notes, standing up.
```

### File: outcome.md

```markdown
# EventStorming outcome

**Date:** ______________
**Flow:** ______________
**Photos of the wall:** ______________

## Problem we picked

- Problem:
- Votes or reason:
- Owner:
- First step, and the date to report it:

## Open questions

| Question | Who can answer | By when |
|---|---|---|
| | | |

## Words used differently

| Word | Meaning to one group | Meaning to another |
|---|---|---|
| | | |

## Guesses on the wall that nobody in the room had observed

| Guess | How we will check it |
|---|---|
| | |
```

### File: run-sheet.md

```markdown
# Big Picture run sheet

Times assume one day with breaks. Shorten a step if the wall is ready.

| Step | What happens | Facilitator says | Time |
|---|---|---|---|
| Opening | State the goal and the flow's start and end | "Write things that happened, in the past tense, one per note." | 15 min |
| Chaotic exploration | Everyone writes and sticks events at once | "Do not wait for agreement. Duplicates are fine." | 60 min |
| Timeline | Put events in one order, left to right | "What happens before this?" | 90 min |
| Hot spots | Mark conflicts, doubts and blockers in magenta | "Park it on a note and keep going." | during all steps |
| People and systems | Add who acts and which systems take part | "Who does this? What tool?" | 45 min |
| Walkthrough | A narrator tells the story; others correct it | "Stop me where it is wrong." | 60 min |
| Arrow voting (optional) | Each person points to what to address | "Where would you start?" | 15 min |
| Close | Name an owner for the top item, photograph the wall | "Who takes this, and by when do we hear back?" | 20 min |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
