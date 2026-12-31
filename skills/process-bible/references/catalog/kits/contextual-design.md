# Start Contextual Design with a few visits

Watch a few people do one task, build a wall of observations together, and test one paper redesign with them.

This page as Markdown: https://process-bible.koeda.me/start/contextual-design.md

This kit runs a cut-down first round of [Contextual Design](../processes/contextual-design.md). **Our reading:** it is smaller than the full method, which also models the work in several ways and lays out a User Environment Design. The sources are cited on that page.

## Before you start

- You can sit with people while they do real work.
- At least one other person can interpret visits with you. A thesis author who worked largely alone did not think a true team effort was feasible, and describes adaptations.
- Agree who decides when what users need conflicts with what the sponsor wants. In a study of practitioners, the method surfaced such conflicts far more often than it helped resolve them.

## Smallest version

**Our reading:** visits to a few people, a joint interpretation of each, an affinity wall, one sketched redesign and a test of it with users. Without the visits it is a brainstorm, and without the test the redesign stays the team's guess.

## First day

**Our reading:** this order gets the first visit booked.

1. Pick one kind of user and one task.
2. Name the sponsor and write the rule for conflicts on the [visit guide](contextual-design.md#file-visitmd).
3. Book a few visits. In the 1998 version a visit usually lasts 2 or 3 hours.
4. Name who interprets with the visitor.

## First two weeks

**Our reading:** these steps follow the cut-down order on the process page.

1. Visit: watch and question the person while they work. Do not move the interview to a meeting room.
2. Soon afterwards, interpret the visit with someone else and write one note per observation on the [interpretation sheet](contextual-design.md#file-interpretationmd).
3. Group the notes from all visits into an affinity diagram, using the [wall sheet](contextual-design.md#file-wallmd). Write down where people get stuck.
4. Invite those who will build and pay to read the wall and add ideas.
5. Sketch one redesign on paper.
6. Take it back to users and have them replay recent work with it. Change the sketch, the design or your notes according to what happens.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the layouts and wording in these templates are ours.

- [Visit guide](contextual-design.md#file-visitmd)
- [Interpretation sheet](contextual-design.md#file-interpretationmd)
- [Wall sheet](contextual-design.md#file-wallmd)

## Signs it is working, signs it is not

**Our reading:** check after the first mock-up test.

| Working | Not working |
|---|---|
| People outside the visits can explain the wall | Only the visitors understand the models |
| An observation contradicted what the team believed | The wall repeats the request list |
| A user changed the mock-up | No user has seen it |
| Conflicts with the sponsor's goals got a decision | They stay on the wall |

## What to add next

- **Notes cannot explain what you saw:** add work models, such as flow and sequence models.
- **The system has many places and functions:** draw the User Environment Design.
- **You need personas, or the team works in [Extreme Programming](extreme-programming.md) or the [Rational Unified Process](rational-unified-process.md):** InContext's handbook on Rapid Contextual Design covers these.

## Hand it to your agent

Save the three templates into `docs/contextual-design/` and write raw visit notes in `docs/contextual-design/notes/`, then paste this. Keep the interpretation session with people; the agent prepares it and checks the grouping. Keep the filled visit and interpretation notes where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
We are running a cut-down Contextual Design round. The templates are in
docs/contextual-design/: visit.md, interpretation.md and wall.md. Raw visit notes are
in docs/contextual-design/notes/.

1. Read the templates, the notes and the README.
2. If there are no notes, fill visit.md with the task you find in this repository,
   marked "proposed", and with observation prompts for it. Do not write findings.
3. If there are notes, split each file into one observation per line in
   interpretation-<file name>.md, following interpretation.md. Keep the person's words
   exact. Mark your own inferences "inferred".
4. Draft wall.md: group the observations, and list under each group the note ids.
   Put notes that fit nowhere under "Unsorted". Do not propose a redesign.
5. Never invent an observation or a user.
6. Do not ask me questions. End with what the team has to check in the interpretation
   session and decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: interpretation.md

```markdown
# Interpretation of visit ______

**Present:** visitor ______________, partner ______________

The visitor retells the visit in order. The partner writes one note per observation.

| Note id | Observation (their words in quotes) | Stuck here? |
|---|---|---|
| V1-01 | | |

## Questions to take back to the person

-
```

### File: visit.md

```markdown
# Visit guide

**Task:** ______________
**Kind of user:** ______________
**Sponsor:** ______________
**When user needs and sponsor goals conflict, this person decides:** ______________

## Opening (10 minutes)

"I want to see how you do this work. Please do what you would do anyway, and I will interrupt to ask."

## During the work

- Watch first. Ask about what just happened: "What made you do that?"
- Say what you think is going on and let the person correct you.
- Ask to see the notes, printouts and spreadsheets they use.

## Visits

| Id | Person (role) | Date | Visitor | Interprets with |
|---|---|---|---|---|
| V1 | | | | |
```

### File: wall.md

```markdown
# Affinity wall

Group notes by what they say about the work. Name each group as a sentence a user could say.

## [Group as a sentence]

- V1-01
- V2-03

## Unsorted

## Where people get stuck

| Problem | Notes | Who needs to hear it |
|---|---|---|
| | | |

## Ideas from builders and sponsor

| Idea | From | Answers which group |
|---|---|---|
| | | |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
