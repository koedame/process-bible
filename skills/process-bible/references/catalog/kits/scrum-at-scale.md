# Start Scrum@Scale

Join a few working Scrum teams into one Scrum of Scrums and give it leaders who can remove impediments.

This page as Markdown: https://process-bible.koeda.me/start/scrum-at-scale.md

This kit starts the first unit of [Scrum@Scale](../processes/scrum-at-scale.md): a few teams, a scaled Daily Scrum and the two leadership groups above them. The Scrum@Scale page gives the sources.

## Before you start

- A few teams already run [Scrum](../processes/scrum.md) well. The guide says an organization that cannot do Scrum cannot scale it, and asks to start with a small reference model.
- **Our reading:** at least one executive who can change policy, budget or priority agrees to attend. Without one, run a [Scrum of Scrums](scrum-of-scrums.md) and stop there.

## Smallest version

**Our reading:** the guide warns that leaving components out limits the benefits, so treat this as a first unit and not the whole framework.

- One Scrum of Scrums, ideally of four or five teams, with a Scrum of Scrums Master.
- A scaled Daily Scrum of at most fifteen minutes and a scaled Retrospective.
- A Product Owner team with a Chief Product Owner.
- An Executive Action Team that keeps an impediment backlog, and an Executive MetaScrum at least once per Sprint.

## First day

1. Choose the teams, and name the Scrum of Scrums Master.
2. **Our reading:** write the open impediments of the last two Sprints into [impediments.csv](scrum-at-scale/impediments.csv).
3. **Our reading:** form the Product Owner team from the teams' Product Owners, then name the Chief Product Owner.
4. Name the Executive Action Team. It works as a Scrum Team.
5. Put the scaled Daily Scrum, the scaled Retrospective and the [Executive MetaScrum](scrum-at-scale.md#file-metascrummd) in the calendar.

## First two weeks

The events, the Executive Action Team and the four metrics come from the Scrum@Scale Guide. Handing over on the same day and starting a metrics file now are our reading.

1. Hold the [scaled Daily Scrum](scrum-at-scale.md#file-scaled-daily-scrummd) after the teams' daily meetings.
2. Pass what the group cannot solve to the Executive Action Team the same day.
3. Hold the scaled Retrospective at the end of the Sprint.
4. At the Executive MetaScrum, show the order of the backlog and ask for the decisions it needs.
5. Start [metrics.csv](scrum-at-scale/metrics.csv). The guide names productivity, value delivery, quality and sustainability as minimum metrics.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

**Our reading:** the layout of these files, including their columns and agendas, is ours.

- [Scaled Daily Scrum](scrum-at-scale.md#file-scaled-daily-scrummd): the fifteen minutes.
- [impediments.csv](scrum-at-scale/impediments.csv): what blocks, who owns it, where it went.
- [Executive MetaScrum](scrum-at-scale.md#file-metascrummd): direction in, decisions out.
- [metrics.csv](scrum-at-scale/metrics.csv): one row per Sprint.

## Signs it is working, signs it is not

**Our reading:** look after the second Sprint.

| Working | Not working |
|---|---|
| An impediment the teams raised was removed | The same impediment is read out every day |
| Executives attend and decide | They send someone who reports back |
| One ordered direction reaches all teams | Each team still takes requests from its own managers |
| Scrum inside the teams holds up | Only the daily meeting was added |

Jeff Sutherland says the most common problem he sees is managers who run waterfall above agile teams. He also says that teams trying only a few practices, such as the daily stand-up, find that it does not work well.

## What to add next

- A second Scrum of Scrums, and a level above the two, as the number of teams grows. The guide nests them this way.
- The other components of the two cycles in the guide, one at a time.

## Hand it to your agent

Save the four templates into `docs/scrum-at-scale/`, then paste this. Who sits on which team is for people to decide.

```text
Set up Scrum@Scale working files in docs/scrum-at-scale/. The templates are scaled-daily-scrum.md,
impediments.csv, metascrum.md and metrics.csv. If one is missing, create it: a 15-minute run sheet;
columns for impediment, teams, owner, escalated to and dates; an executive agenda; one row per
Sprint for productivity, value delivery, quality and sustainability.

1. Read the README, CI configuration and any TODO or issue files.
2. In impediments.csv, add up to five candidate impediments that the repository itself shows, such
   as a failing or missing check. Write "proposed" in the status column and cite the file.
3. In docs/scrum-at-scale/metrics.md, say for each of the four metrics what this repository could
   count, with the command, or write "nothing in the repository".
4. Do not invent numbers, people or teams; write TODO. Change no file outside docs/scrum-at-scale/.
   Do not ask questions.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: metascrum.md

```markdown
# Executive MetaScrum (at least once a Sprint)

**Who:** executives, the Chief Product Owner and others who fund or direct the work.

1. What changed outside since last time?
2. The order of the top of the backlog, and why.
3. Decisions needed from this group.
4. Decisions taken:

| Decision | Who carries it out | By when |
|---|---|---|
| | | |
```

### File: scaled-daily-scrum.md

```markdown
# Scaled Daily Scrum (15 minutes at most)

**Who:** a representative from each team, and the Scrum of Scrums Master.
**When:** after the teams' daily meetings.

1. What stands in the way of a team, or of the teams' shared goal?
2. Which of it does this group remove today, and who does it?
3. What goes to the Executive Action Team? Write it into impediments.csv now.
4. Which work of one team does another need next?
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
