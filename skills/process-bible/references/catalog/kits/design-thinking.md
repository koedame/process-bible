# Start with the d.school five modes

Take one design question through Empathize, Define, Ideate, Prototype and Test with real users.

This page as Markdown: https://process-bible.koeda.me/start/design-thinking.md

This kit runs one small round of the five modes. It follows the d.school's process guide, which is cited on the [design thinking page](../processes/design-thinking.md).

## Before you start

**Our reading:** check these before you begin.

- There is a design question whose answer is open.
- You can reach a few of the people it affects, twice: to watch them and to try prototypes.
- Someone has said who builds the real thing and who decides whether to go on. The process guide settles neither.

## Smallest version

One pass: watch users, write one point of view, list ideas, build cheap prototypes of two or three, and test them with users. **Our reading:** a workshop in which nobody meets a user drops the first and last steps, and what is left is a guess.

## First day

Steps 2 and 3 are our reading.

1. Pick one design question and name the people it affects, in [point-of-view.md](design-thinking.md#file-point-of-viewmd).
2. Invite a few of them for this week and the next. Ask the person who will build the result to join the tests.
3. Prepare the [interview and observation sheet](design-thinking.md#file-interviewmd), and try it on a colleague.

## First two weeks

Steps 1 to 6 follow the modes in the d.school's guide. Taking one round of them over these two weeks is our reading.

1. Empathize: watch some people do the task, and ask why.
2. Define: write one point of view that joins a user, a need and an insight.
3. Ideate: list ideas without judging them. Then vote and take two or three forward.
4. Prototype each cheaply. A storyboard or a wall of notes can be a prototype.
5. Test: put them in users' hands, compare them, keep asking why, and record it in [test-notes.md](design-thinking.md#file-test-notesmd).
6. Decide what to change, including the point of view.

The guide tells teams to iterate. Go back to any mode when a finding calls for it.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the questions and layouts in these templates are ours, not the guide's.

- [point-of-view.md](design-thinking.md#file-point-of-viewmd)
- [interview.md](design-thinking.md#file-interviewmd)
- [test-notes.md](design-thinking.md#file-test-notesmd)

## Signs it is working, signs it is not

The two middle rows follow the d.school guide. A position paper by Hehn and others names the loss of knowledge at a handover. The first row, and having the builder see a test, are our reading.

| Working | Not working |
|---|---|
| The point of view changes after testing | The point of view never changes |
| Testing shows how people use and misuse the prototype | Testing asks only whether people like it |
| Prototypes are thrown away without regret | The team grows attached to one prototype |
| The builder has seen a test | What was learned is lost at the handover |

## What to add next

**Our reading:** the same techniques can go into meetings you already hold. The page reports storyboards, personas, sketching and usability testing observed or mentioned for [Scrum](../processes/scrum.md) meetings.

## Hand it to your agent

Copy the three templates into `docs/design-thinking/`, write the design question, then paste this. People meet the users; the agent prepares and sorts. Keep the filled interview and test notes where only the team can read them, not in a repository that others can read: they hold what real people said.

```text
We are running one round of the d.school five modes in docs/design-thinking/.

1. Read the three files. If the design question or the people it affects is empty, ask me and stop.
2. Fill interview.md with questions about what people did the last time they did the task, and what
   to watch. No leading questions and no questions about whether they like an idea.
3. If there are real notes under "What we saw and heard" in point-of-view.md, propose up to three
   points of view, each naming the notes it rests on. If there are none, leave them empty.
4. Never invent a user, a quote or a test result, and never play the user.
5. End with what a person has to do next.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: interview.md

```markdown
# Interview and observation

## Ask

1. Tell me about the last time you did this.
2. Can you show me how you did it?
3. What happened just before?
4. Where did you stop, or ask someone?
5. Why did you do it that way?

## Watch for

- Workarounds: paper notes, copied files, a second tool.
- Differences between what people say and what they do.
- Steps repeated or skipped.

## Right after

Write what you saw before what you think it means.
```

### File: point-of-view.md

```markdown
# Point of view

- Design question:
- People it affects:

## What we saw and heard

| Who | What they did or said | What surprised us |
|---|---|---|

## Point of view

[User] needs [need] because [insight].

- User:
- Need (a verb):
- Insight (what we learned that was not obvious):

## Ideas

List first, judge later. Then vote and mark two or three to prototype.

| Idea | Votes | Prototype? |
|---|---|---|
```

### File: test-notes.md

```markdown
# Test notes

One block per person per prototype.

- Person:
- Prototype:
- Task we gave:
- What they did, including misuse:
- What they said, and their answer to "why?":
- What this changes (prototype / point of view / nothing):
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
