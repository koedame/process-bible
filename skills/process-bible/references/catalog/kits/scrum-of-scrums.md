# Start a Scrum of Scrums

Count the waits between teams, hold a short cross-team meeting for a month, then check whether the waits got shorter.

This page as Markdown: https://process-bible.koeda.me/start/scrum-of-scrums.md

This kit adds a [Scrum of Scrums](../processes/scrum-of-scrums.md) to teams that already work, as a one-month trial. The practice page gives the sources.

## Before you start

- Two or more teams whose work depends on each other. The practice comes from [Scrum](../processes/scrum.md) teams.
- **Our reading:** if one person can name no wait on another team from the last month, do not start the meeting.

## Smallest version

One person from each team meets for fifteen minutes and keeps a list of what blocks them and who removes it. The Agile Alliance glossary allows technical contributors, Scrum Masters or managers as these ambassadors. **Our reading:** send someone who works on the parts that collide.

## First day

All four steps are our reading of how to set up the first meeting.

1. List the dependencies the teams hit in the last two Sprints in [dependencies.csv](scrum-of-scrums/dependencies.csv), with how many days each waited.
2. Invite one person from each team.
3. Choose a time after the teams' own daily meetings.
4. Hold the first meeting with the [run sheet](scrum-of-scrums.md#file-meetingmd).

## First two weeks

The twice-a-week option in step 1 and all of step 4 are our reading.

1. Meet daily, as later descriptions have it. Where dependencies are rare, meet twice a week and see how long items sit.
2. Add each new dependency to the list with the date it was noticed, and the date it was cleared.
3. When an item needs detail, the people who do the work talk directly after the meeting.
4. Take what nobody in the room can decide to a named manager the same day.

After a month, run the [review](scrum-of-scrums.md#file-reviewmd). Keep, change or stop the meeting.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the layout of these files, including their columns and agendas, is ours.

- [dependencies.csv](scrum-of-scrums/dependencies.csv): the list, and the measure of waiting.
- [meeting.md](scrum-of-scrums.md#file-meetingmd): the fifteen minutes.
- [review.md](scrum-of-scrums.md#file-reviewmd): the check after a month.

## Signs it is working, signs it is not

**Our reading:** compare with the list you made on the first day.

| Working | Not working |
|---|---|
| Items wait fewer days than before | The same items stay open for weeks |
| Teams agree who is responsible for an interface | Each team reports progress and nothing is asked of another |
| People call each other outside the meeting | News reaches a team only through its representative, late |

## What to add next

**Our reading:** consider these when the meeting is not enough.

- Agree the interface between two teams that keep colliding, and test it in CI.
- A structure with people who can act on what the meeting finds, such as [Scrum@Scale](../processes/scrum-at-scale.md), when impediments outrun the group.

## Hand it to your agent

Save the three templates into `docs/sos/`, then paste this.

```text
Set up Scrum of Scrums files in docs/sos/. The templates are dependencies.csv, meeting.md and
review.md. If one is missing, create it: a CSV with dependency, from_team, on_team, noticed_on,
cleared_on, days_waiting and owner; a 15-minute run sheet; a one-month review.

1. Read the directory layout, code owner files, and the imports and service configuration that
   connect one part of this repository to another.
2. Write docs/sos/shared-parts.md: the places where two parts depend on each other, each with the
   file that shows it. These are candidates for the teams to check, not dependencies they have hit.
3. Leave dependencies.csv with its header only. Do not invent teams, dates or waits.
4. Change no file outside docs/sos/. Do not ask questions.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: meeting.md

```markdown
# Scrum of Scrums (15 minutes)

**Who:** one person from each team.
**When:** after the teams' own daily meetings.

Each team in turn:

1. What did we finish that another team waits for?
2. What do we do next that touches another team?
3. What blocks us, and which team or person can unblock it?

Then, for each open item in dependencies.csv: who removes it, and by when?
```

### File: review.md

```markdown
# Review after one month

| | Before | This month |
|---|---|---|
| Dependencies noted | | |
| Median days waiting | | |
| Items still open | | |

1. Did the waits get shorter?
2. Who found the meeting useful, and who did not?
3. Keep it, change the frequency or the people, or stop. Decision:
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
