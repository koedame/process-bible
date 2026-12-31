# Start with the Double Diamond

Take one problem through Discover, Define, Develop and Deliver, with a written brief in the middle.

This page as Markdown: https://process-bible.koeda.me/start/double-diamond.md

The Double Diamond is a picture of a design process, so this kit adds the paper it does not come with: a brief, a log and a date for closing each diamond. The [Double Diamond page](../processes/double-diamond.md) gives the sources.

## Before you start

Our reading of what has to be true before you start:

- The problem is still open. If a contract or a manager has fixed the solution, say so instead of running a first diamond for show.
- You can watch and talk to some people who have the problem.
- Someone can decide what goes into the brief.

## Smallest version

Two rounds of widening and narrowing: one that ends in a brief stating the problem, and one that ends in a tested answer. **Our reading:** if the brief cannot differ from the question you began with, you are running only the second diamond.

## First day

These four steps are our reading of how to begin.

1. Write the question you start with, and name who has the problem, in [brief.md](double-diamond.md#file-briefmd).
2. Set a date for closing each diamond in [log.md](double-diamond.md#file-logmd), and allow one return.
3. Arrange the first visits or calls with the people named.
4. Write down what you already believe, so you can tell later what you learned.

## First two weeks

The four phase names are the Design Council's. What to do in each is our reading.

1. Discover: watch those people and talk to them before proposing anything.
2. Define: write one brief that states the problem to solve, and what you decided to leave out.
3. Develop: make several different answers, including ones you expect to drop.
4. Decide how many of them you can test before you make them.
5. Deliver: test them small, keep one, and record what would send you back.

**Our reading:** two weeks suits a small question. For a larger one, keep the order and move the dates.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [brief.md](double-diamond.md#file-briefmd): the starting question and the problem you chose.
- [log.md](double-diamond.md#file-logmd): closing dates, returns and dropped options.

## Signs it is working, signs it is not

The signs in this table are our reading.

| Working | Not working |
|---|---|
| The brief differs from the starting question, or says why it did not | Discover confirms a solution chosen before it began |
| Dropped options are written down | One answer is made in Develop |
| A finding sends the team back, once, with a new date | The four phases are run as a fixed schedule that allows no return |

## What to add next

**Our reading:** methods for the phases. The [d.school five modes](../processes/design-thinking.md) give steps for watching people and testing prototypes. A [Design Sprint](../processes/design-sprint.md) packs a narrower question into five days.

## Hand it to your agent

Copy the two templates into `docs/design/`, then paste this. Visits, interviews and tests with users stay with people.

```text
Help us run a Double Diamond using docs/design/brief.md and docs/design/log.md.

1. Read both. If "Starting question" or "Who has the problem" is empty, ask me and stop.
2. Gather what this repository already says about the problem (issues, notes, support text). List it in
   docs/design/discover-notes.md, each line with the file it came from. Mark anything you infer as
   "assumption". If the repository says nothing, write that.
3. In the same file, write up to eight questions to ask the people who have the problem, and what to watch them do.
4. Do not write the brief's "Problem to solve", propose solutions, or invent user quotes. Those wait
   until we have talked to users.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: brief.md

```markdown
# Brief

## At the start

- Starting question:
- Who has the problem:
- What we believe today:

## After Discover (Define)

- Problem to solve (one or two sentences):
- What we saw or heard that supports it:
- What we decided to leave out:
- Who decided, and when:

## After testing (Deliver)

- Answer we keep:
- What the test showed:
- What would send us back to the problem:
```

### File: log.md

```markdown
# Diamond log

| Diamond | Close by | Closed on | Returns (date, reason, new close date) |
|---|---|---|---|
| Problem: Discover and Define | | | |
| Solution: Develop and Deliver | | | |

Allowed returns for each diamond: 1.

## Options

| Option | Made in | Tested? | Kept or dropped | Why |
|---|---|---|---|---|
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
