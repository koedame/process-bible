# Dual-track agile starter kit

One team that tests ideas and builds software side by side, with a board for both and a rule for what crosses between them.

This page as Markdown: https://process-bible.koeda.me/start/dual-track-agile.md

This kit adds a discovery track beside a team that already delivers. The [Dual-track agile page](../processes/dual-track-agile.md) gives the history, including why Marty Cagan later dropped the name.

Steps marked **Our reading** are this catalog's advice. The sources for the others are on the [Dual-track agile page](../processes/dual-track-agile.md).

## Before you start

**Our reading** covers each condition below that does not name a source.

- The team already builds and releases in some rhythm. This kit does not set that up.
- Patton has a product manager, a designer and a senior engineer lead discovery, so those three are available.
- Users can be reached within days. Otherwise discovery runs on the team's opinions.
- The team may drop an idea. Under a fixed-scope contract, settle that first.

## Smallest version

One team, one idea in discovery with a decision at the end of it (build, kill or keep learning), and the results where everyone sees them.

## First day

1. **Our reading:** set up the [board](dual-track-agile.md#file-boardmd) with what is being built now.
2. Pick one idea. Write the problem you believe you are solving and for whom, the solution you would build, and the measure of success.
3. Pick the assumption that worries you most.
4. Agree the [working agreement](dual-track-agile.md#file-working-agreementmd). Keep one team, and invite the rest into discovery tasks.

## First two weeks

1. Test the assumption in a few hours to a few days.
2. Decide: build it, kill it or keep learning.
3. **Our reading:** An idea to build moves to the delivery backlog with what was learned attached.
4. After release, measure, and feed what you find into the next question.
5. **Our reading:** once a week, spend 30 minutes on the whole board. Ask what was killed, what is waiting and what a release taught.

Desirée Sy's team had designers test prototypes at least one cycle ahead of developers, and usability test the built version to catch design drift. The designers and developers were separate tracks of roles. **Our reading:** borrow the lead time and the check, and keep one team.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Board with both tracks](dual-track-agile.md#file-boardmd)
- [Working agreement](dual-track-agile.md#file-working-agreementmd)

## Signs it is working, signs it is not

Working: ideas are changed or killed. Patton says discovery done right does both substantially.

Not working:

- Every idea comes out of discovery as a backlog item.
- Discovery runs first and then ends.
- Developers wait weeks for product managers and designers to finish.
- Pressure to shorten discovery, which usually means deciding to build before the team is confident.
- The built feature differs from the tested design.

## What to add next

**Our reading:** add these when the need shows.

- The [Product Discovery kit](product-discovery.md) for how to test a single idea.
- The [Continuous Discovery kit](continuous-discovery.md) once weekly customer contact is realistic.

## Hand it to your agent

Copy the two template files into `docs/discovery/` in your repository. Then paste this to your coding agent.

```text
We are adding a discovery track beside the delivery work in this repository. It stays one team.

Read docs/discovery/board.md and docs/discovery/working-agreement.md, then the README, the recent git log and any issue or TODO files.

Do this without stopping to ask me questions:
1. Fill the delivery columns of docs/discovery/board.md from what the repository shows is in progress. Give the source of each card. If you find nothing, leave the columns empty and say so.
2. Put ideas that are written down but untested under "Ideas". Do not invent ideas.
3. In docs/discovery/working-agreement.md, leave names and days empty and mark them "to decide".
4. Do not change code or create issues on any server.

End with the list of screen settings a person could make if the team uses a tracker instead of this file: the column names and the rule for moving a card to delivery.
```

A person sets up any tracker on screen, names the three leads and picks the first idea.

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: board.md

```markdown
# Board

One board, one team. A card is in one column only.

## Discovery

| Ideas | Testing (at most 2) | Decided: kill | Decided: keep learning |
|---|---|---|---|

## Delivery

| Ready (tested, or needs no test) | Building | Released, measuring | Done |
|---|---|---|---|

## Card fields

- Problem, and for whom
- Solution we would build
- Measure of success
- Riskiest assumption
- Kind of work: needs discovery / tactical design only / engineering only
- Result and decision, with date

## Rule for moving to Ready

A card moves when the decision is "build" and the result is written on it, or when it is marked as needing no test.
```

### File: working-agreement.md

```markdown
# Working agreement: discovery beside delivery

- Discovery leads: product manager ______, designer ______, senior engineer ______
- Everyone else joins discovery tasks when asked, and may ask to join.
- Time reserved for discovery each week: ______
- Board review: ______ (day, time), 30 minutes
- At most 2 ideas in testing.
- A test is planned to take hours to days. If it needs longer, we split the question.
- Killing an idea is a normal result, and we write down why.
- The person who tested a design checks the built version before release.
- We read this again after four weeks and change what did not work.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
