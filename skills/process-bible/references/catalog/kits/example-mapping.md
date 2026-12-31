# Start Example Mapping

Map one story into rules, examples and open questions in 25 minutes, before anyone builds it.

This page as Markdown: https://process-bible.koeda.me/start/example-mapping.md

This kit runs your first [Example Mapping](../processes/example-mapping.md) sessions. What it takes from Matt Wynne, Cucumber's documentation and case studies is cited on that page.

## Before you start

- One story that is due soon and large enough to be worth a discussion.
- At least a developer, a tester and a product person can meet. For a discovery workshop, Cucumber's documentation suggests three to six people.
- Cards or notes in four colors, or a shared document if the team is apart.

## Smallest version

One story, three roles, 25 minutes. The yellow card is the story, blue cards are rules, green cards are examples and red cards are questions. Writing Gherkin scenarios in the session is not required, and Wynne generally advises against it.

## First day

**Our reading:** this order gets one story mapped the same day.

1. Pick the story and invite the three roles.
2. Choose who facilitates. Wynne advises a facilitator while the group is still learning.
3. Run the session with the [run sheet](example-mapping.md#file-run-sheetmd).
4. Write the result on the [map template](example-mapping.md#file-mapmd) and attach it to the story.
5. Give each red card a name of a person who will find the answer.

## First two weeks

Map each story shortly before it is built. Wynne recommends frequent sessions, often every other day, over one large batch.

1. In the first two sessions, have someone moderate. The authors of two case studies conclude that a team needs about two moderated sessions and should then manage largely on its own.
2. If one person writes most of the cards, ask that person to ask the others first.
3. If many stories are very small, group related ones. In one study a session with five still worked, and one with nine lost focus.
4. If a story does not fit 25 minutes, slice it, or give the product person homework and meet again.
5. **Our reading:** after about five stories, ask the builders whether a rule or example was missing when they coded.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the layouts in these templates are ours.

- [Run sheet](example-mapping.md#file-run-sheetmd): the 25 minutes, step by step.
- [Map template](example-mapping.md#file-mapmd): the four kinds of card as text.

## Signs it is working, signs it is not

**Our reading:** look at the last five maps.

| Working | Not working |
|---|---|
| Some stories are sliced or sent back after mapping | Every story passes the vote |
| Red cards get answers before coding starts | Red cards stay open and someone guesses |
| All three roles add examples | One person writes, others nod |
| Sessions end around the time box | The talk turns to wording or to the solution |

## What to add next

Add one when you see the need.

- **A question needs investigation:** run a [Spike](../processes/spike.md).
- **The team wants executable specifications:** have the developer and tester draft Gherkin from the examples after the session.
- **Stories keep entering work unready:** write a [Definition of Ready](../processes/definition-of-ready.md).

## Hand it to your agent

Save the two templates into `docs/example-mapping/` and put the story in a file, then paste this. The people who own the story still decide which examples are right.

```text
Draft material for an Example Mapping session. The templates are in docs/example-mapping/:
map.md and run-sheet.md. If map.md is missing, create it with: Story, Rules (each with
its Examples), Questions, Set aside, Vote.

1. Find the story to map: the file I named, or else the story, issue or TODO files in
   the repository. If there are several and none is named, take the first and say which.
2. Read the code and docs that the story touches.
3. Write docs/example-mapping/<story-name>.md from map.md. Under each rule that the
   story or the code already states, say where it comes from. Mark every other rule
   and every example "proposed".
4. Name examples loosely, as "the one where ...".
5. Where you cannot tell the expected outcome, write a question. Do not choose an
   answer, and leave the vote empty.
6. Do not ask me questions. End with the questions a person must answer.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: map.md

```markdown
# Story: ______________

Mapped on ______________ by ______________

## Rule 1: ______________

- The one where ______________ → ______________
- The one where ______________ → ______________

## Rule 2: ______________

- The one where ______________ → ______________

## Questions

| Question | Who finds out | By when | Answer |
|---|---|---|---|
| | | | |

## Set aside for later

-

## Vote

Ready to pull into development: yes / no. If no, what is missing:
```

### File: run-sheet.md

```markdown
# Example Mapping run sheet

**Time box:** 25 minutes. Set a timer.
**Present:** developer, tester, product person. Facilitator: ______________

1. Write the story on a yellow card and put it at the top.
2. Add cards in whatever order the talk produces them:
   - Blue: a rule, or acceptance criterion, under the story.
   - Green: an example, under the rule it illustrates. Name it "the one where ...".
   - Red: a question nobody here can answer. Write it and move on.
3. Part of the story can wait? Write it on its own card and set it aside.
4. Thumb vote: is this ready to pull into development? A few minor questions may stay open.
5. Not ready? Name what is missing, who gets it, and when we map again.

## Read the table

- Many red cards: there is much to learn.
- Many blue cards: the story may be too big.
- Many green cards under one rule: the rule may hide several.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
