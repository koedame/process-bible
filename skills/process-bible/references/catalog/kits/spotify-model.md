# Start from the Spotify Model

Name the problem, record which teams block which, then try squad missions and protected guild time.

This page as Markdown: https://process-bible.koeda.me/start/spotify-model.md

This kit does not reorganize a company. It takes parts of the [Spotify Model](../processes/spotify-model.md) and tries them against a problem you can name. Henrik Kniberg wrote in 2015 that the 2012 article was just an example of how one company works, and not intended as a generic framework. The page gives the sources.

## Before you start

Our reading of what has to be true before you start:

- Several teams work on one product organization. One team has nothing for tribes, chapters or guilds to connect.
- You can name the problem, such as waiting between teams or specialists with no peers.
- Whoever can change team missions and release rights takes part. New names alone leave the dependencies where they were.

## Smallest version

**Our reading:** there is no official minimum. We would keep these three, and change no titles until they show something.

- Teams with a lasting mission, one product owner each, and a written answer to who is accountable for engineering.
- A list of which teams block which.
- For a shared skill, one guild with time on the calendar.

## First day

**Our reading:** a day with the teams' product owners and engineering managers is enough for this.

1. Write the problem at the top of the [review sheet](spotify-model.md#file-reviewmd), with how you would see it improve.
2. Fill one [team sheet](spotify-model.md#file-teammd) for each team: mission, product owner, what it can release alone and who is accountable.
3. Ask every team what blocked or slowed it lately, and write each case into [dependencies.csv](spotify-model/dependencies.csv). Spotify regularly asked its squads this.
4. Pick the worst block and name who works on it.

## First two weeks

1. Change priorities, organization or architecture to remove that block. These are the levers the 2012 article names.
2. **Our reading:** hold one guild meeting on a subject people ask for, using the [guild sheet](spotify-model.md#file-guildmd). Put the next one in the calendar with the time allowed for it.
3. Let each team keep the method it uses. In the article, squads ran [Scrum](scrum.md), Kanban or a mix.
4. **Our reading:** at the end, add to the list what blocked teams this time, and fill the review sheet.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the layout of these files, including their columns and questions, is ours.

- [Team sheet](spotify-model.md#file-teammd): mission, ownership and accountability.
- [dependencies.csv](spotify-model/dependencies.csv): who blocked whom and for how long.
- [Guild sheet](spotify-model.md#file-guildmd): subject, time and who comes.
- [Review sheet](spotify-model.md#file-reviewmd): the problem and whether it moved.

## Signs it is working, signs it is not

**Our reading:** review after a month, and again after a quarter.

| Working | Not working |
|---|---|
| A block on the list is gone and teams notice | Teams were renamed and wait as before |
| A team releases its part without another team | Every release still needs three teams |
| People know who settles an engineering disagreement | Several managers must agree and nobody decides |
| People bring their own problems to the guild | The guild is a slide talk few attend |

Low guild attendance alone is not proof of failure: the authors of a study of four Spotify guilds say so.

## What to add next

- A chapter, when people with one skill in one area need a lead. In the 2012 article the chapter lead is their line manager, so this changes reporting lines.
- A short written list of accepted technologies or other constraints. A 2023 study describes autonomy at Spotify as bounded by a few such constraints.

## Hand it to your agent

Save the four templates into `docs/squads/`, then paste this. Missions, accountability and team names are for people to decide.

```text
Prepare working files in docs/squads/ to find dependencies between teams. The templates are team.md,
dependencies.csv, guild.md and review.md. If one is missing, create it: a team sheet with mission,
product owner, what it releases alone and who is accountable for engineering; a CSV with
blocked_team, blocking_team, what, since, cleared_on and owner; a guild sheet; a review sheet.

1. Read the directory layout, code owner files, CI and deployment configuration, and the imports
   and service configuration that connect one part to another.
2. Write docs/squads/shared-parts.md: which parts depend on each other or release together, each
   with the file that shows it. Name owners only where a code owner file does.
3. Leave dependencies.csv with its header only. Do not invent teams, missions, waits or people.
4. Do not propose a reorganization. Change no file outside docs/squads/. Do not ask questions.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: guild.md

```markdown
# Guild: (subject)

**Who keeps it going:**
**Time allowed for members:** (hours a month, agreed with their managers)
**Next meeting:**
**Open to:** anyone who wants to join

## Problems members want to discuss

-

## What we learned, and who should hear it

| Date | Item | Passed to |
|---|---|---|
| | | |
```

### File: review.md

```markdown
# Review

**Problem we set out to solve:**
**How we would see it improve:**

| | At the start | Now |
|---|---|---|
| Open blocks between teams | | |
| Median days blocked | | |

1. Did the problem move?
2. What did we change that did not help?
3. Keep, change or stop. Decision:
```

### File: team.md

```markdown
# Team: (name)

**Mission** (long-term, one or two sentences):
**Product owner:**
**Part of the product it looks after:**
**Accountable for its engineering work:**

| Can the team do this alone? | Yes / No | If not, who is needed |
|---|---|---|
| Build a change | | |
| Test it | | |
| Release it | | |
| Fix it in production | | |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
