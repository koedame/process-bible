# Start with user stories

Cards in the customer's words, a conversation when a story is scheduled, and acceptance tests that show it is done.

This page as Markdown: https://process-bible.koeda.me/start/user-stories.md

This kit runs one iteration with [user stories](../processes/user-stories.md). The practice page gives the sources.

## Before you start

- A customer, or someone who speaks for the users, whom you can talk to during the iteration. **Our reading:** if you reach them only at milestones, the conversation the card stands for cannot happen.
- **Our reading:** if an auditor needs a written record of what was agreed, plan to make it separately.

## Smallest version

Ron Jeffries named three aspects: card, conversation and confirmation. **Our reading:** keep all three. A card without a conversation is a title, and without a test nobody can say it is done.

## First day

1. Ask the customer to write each need on a [card](user-stories.md#file-storymd) in their own words. Don Wells's XP page says about three sentences.
2. Estimate each story with the people who will build it. Wells gives one to three weeks of ideal time, and splits longer ones and combines those under a week.
3. **Our reading:** put the cards in order and discuss only those near the top in detail.

## First two weeks

1. At the start of the iteration, talk through each chosen story and have the customer define its [acceptance tests](user-stories.md#file-acceptance-testsmd).
2. **Our reading:** automate the tests you can, as you build. The Agile Alliance glossary warns that working in small increments all but requires significant test automation.
3. At the end of the iteration, show the customer the tests running.
4. **Our reading:** note which stories were misread, and what the conversation missed.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the layout of these files, including their columns and agendas, is ours.

- [Story card](user-stories.md#file-storymd): the need, the notes and the tests.
- [Acceptance tests](user-stories.md#file-acceptance-testsmd): examples the customer can check.

## Signs it is working, signs it is not

**Our reading:** look at the end of the first iteration.

| Working | Not working |
|---|---|
| Developers ask the customer questions while building | Cards are long and nobody asks anything |
| A story describes something a user needs | It names a screen or a button, which the glossary says is not a story |
| The customer accepts by watching tests or trying the result | Done is decided by the developers alone |
| Stories come from people's needs | One story per section of a requirements document |

## What to add next

- [Planning Poker](planning-poker.md) for the estimates.
- [Release Planning](release-planning.md) to decide what goes into which release.

## Hand it to your agent

Save the two templates into `docs/stories/`, write your needs in plain words in `docs/stories/needs.md`, then paste this. If other people can read the repository, keep the needs file and the filled cards in a private place, because they hold what real people said.

```text
Turn the needs in docs/stories/needs.md into story cards in docs/stories/, one file per story,
using story.md and acceptance-tests.md. If a template is missing, create it: a short need in the
customer's words, open questions, estimate and acceptance tests as given / when / then.

1. If needs.md is missing or empty, say so and stop. Do not invent needs.
2. Keep the customer's words in the card. Split a need only where it holds two things a user could
   use separately.
3. Under "Questions for the customer", write what you cannot tell from the text.
4. Propose acceptance tests and mark each "proposed": the customer defines them.
5. Leave estimate and order empty. Change no file outside docs/stories/. Do not ask me questions;
   put them on the cards.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: acceptance-tests.md

```markdown
# Acceptance tests: (story name)

The customer defines these at the start of the iteration.

| Given | When | Then | Passed on |
|---|---|---|---|
| (the starting situation) | (what the user does) | (what the customer expects to see) | |
```

### File: story.md

```markdown
# (short name of the need)

**Need, in the customer's words** (about three sentences):

**Customer contact:**

**Order** (set by the customer):

**Estimate** (by the people who build it):

## Questions for the customer

-

## Notes from the conversation

Date, who spoke, what was decided. Link examples and documents here.

## Acceptance tests

Copy the table from acceptance-tests.md here, so that each card carries its own tests.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
