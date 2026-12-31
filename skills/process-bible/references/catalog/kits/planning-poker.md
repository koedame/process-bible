# Start Planning Poker

Estimate one story at a time with cards shown together, and talk about the differences.

This page as Markdown: https://process-bible.koeda.me/start/planning-poker.md

This kit runs one [Planning Poker](../processes/planning-poker.md) session. The practice page gives the sources. The estimates usually feed [release planning](release-planning.md).

## Before you start

- The people who will build the work, and a customer who can answer questions about each item.
- Items written so that they can be read aloud, such as [user stories](user-stories.md).
- **Our reading:** if nobody can say what an item needs, do not vote on it. Find out first.

## Smallest version

The customer reads a story, the team asks what it needs to, everyone chooses a card without discussing it, and all cards turn over together. The team talks about the differences.

## First day

1. Give each person cards with 1, 2, 3, 5, 7, 10 days and infinity, the values in James Grenning's paper. Paper cards or a chat message sent at once both work.
2. Read the [session sheet](planning-poker.md#file-sessionmd) aloud.
3. **Our reading:** estimate about five stories and stop. Write them into [estimates.csv](planning-poker/estimates.csv).
4. **Our reading:** ask what took long, and change the sheet.

## First two weeks

1. Estimate stories as they come up for planning.
2. Split a story that draws the infinity card. In the paper, that is a story over two weeks.
3. **Our reading:** when a story is finished, write down how long it took next to the estimate. Use it to talk, not to blame.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the layout of these files, including their columns and agendas, is ours.

- [Session sheet](planning-poker.md#file-sessionmd): the steps and the rules for disagreement.
- [estimates.csv](planning-poker/estimates.csv): one row per story.

## Signs it is working, signs it is not

**Our reading:** judge after a few sessions.

| Working | Not working |
|---|---|
| A wide spread led to a question nobody had asked | Everyone waits for the senior person's card |
| Quiet members explain their cards | Two people argue and the rest drift |
| A session ends when the stories for planning are done | Sessions run for days |
| Some stories are sent back to be split or clarified | Agreement is forced until the numbers match |

## What to add next

- A [spike](../processes/spike.md) for a story that is too uncertain to estimate.
- **Our reading:** if the numbers change no decision, try [#NoEstimates](noestimates.md).

## Hand it to your agent

Save the two templates into `docs/estimation/`, put your stories in `docs/estimation/stories.md`, then paste this. The agent prepares and does not vote.

```text
Prepare a Planning Poker session from docs/estimation/stories.md, using session.md and
estimates.csv in docs/estimation/. If a template is missing, create it: the session steps, and a
CSV with story, first_round, agreed_days, note and actual_days.

1. If stories.md is missing or has no stories, say so and stop. Do not invent stories.
2. Add one row per story to estimates.csv. Leave every estimate empty.
3. Write docs/estimation/questions.md: for each story, the questions the customer should answer
   before the vote, and the files in this repository it is likely to touch.
4. Do not estimate, rank or compare sizes, so that the team's first cards are its own.
5. Change no file outside docs/estimation/. Do not ask me questions.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: session.md

```markdown
# Planning Poker session

**Cards:** 1, 2, 3, 5, 7, 10 days, infinity.

For each story:

1. The customer reads it and answers questions.
2. Everyone who will build it chooses a card in private.
3. All cards are shown at once.
4. If they differ, the highest and the lowest explain.
5. Vote again.
6. Still no agreement: defer the story, split it, or take the lower estimate.
7. Infinity: send the story back to be split.

Do not force agreement. A wide spread tells us the work is uncertain; write that in the note.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
