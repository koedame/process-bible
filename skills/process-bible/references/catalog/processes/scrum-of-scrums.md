# Scrum of Scrums

`scrum-of-scrums` · practice · Many teams together

A meeting in which one representative from each team coordinates the work between teams.

* This page as Markdown: https://process-bible.koeda.me/processes/scrum-of-scrums.md
* Origin: Jeff Sutherland, 1996
* Starter kit: [Start a Scrum of Scrums](../kits/scrum-of-scrums.md)
* With AI (no-change-reported): The sources read for this page do not discuss AI.[^glossary]

## What people mean by it

Two sources cited here use the name for different things. The Agile Alliance glossary describes a daily meeting of ambassadors.[^glossary] The Scrum@Scale guide describes a larger team made of several teams, which operates as if it were a Scrum Team.[^guide]

| What "we have a Scrum of Scrums" can mean | How to tell | What to expect |
|---|---|---|
| A meeting across teams | Each team names an ambassador to attend it | Reports on completions, next steps and impediments, with a focus on coordination[^glossary] |
| A team of teams, as in Scrum@Scale | It has a Scrum of Scrums Master and holds scaled versions of Scrum events | The teams are responsible together for a fully integrated set of increments every Sprint[^guide] |

**Our reading:** ask what the teams delivered together last Sprint, and who was accountable for it. The answer shows whether to expect a meeting or a unit with work of its own.

## Words used here

| Word | What it means here |
|---|---|
| Ambassador | The person a team sends to the meeting to speak for it.[^glossary] |
| Impediment | Something that blocks a team. Here the focus is on what takes coordination between teams.[^glossary] |
| Dependency | **Our reading:** work of one team that cannot go on or be finished without something from another. |
| Sprint | **Our reading:** Scrum's fixed period of work, one month or less, used here to look back and to check results. |

## What it solves

- **Work that waits on another team.** The ambassadors report what was completed, what comes next and what blocks them.[^glossary]
- **Unclear boundaries between teams.** Fixes can include agreeing interfaces and negotiating who is responsible for what.[^glossary]
- **Size.** The glossary presents it as a way to scale Scrum to groups of more than a dozen people, split into teams of five to ten.[^glossary]

## What it does not solve

- **Quality of each team's Scrum.** Sutherland wrote that the most difficult problem at IDX was ensuring the quality of each team's Scrum process, particularly when the entire organization had to learn Scrum at once.[^papers]
- **Our reading:** it does not order the work. Without a shared Product Owner or a shared backlog, the meeting can settle how but not what first.
- **Our reading:** integrating the code is still work to do. The meeting only tells you that integration is needed.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A few teams with real dependencies | fits | **Our reading:** one short meeting reaches all of them. |
| Many teams | strains | **Our reading:** the meeting grows, so groups of groups are needed. |
| Teams with no shared work | strains | **Our reading:** there is nothing for representatives to settle. |
| Trouble that needs someone with authority | strains | **Our reading:** representatives can report it and not remove it. |

## Strengths and weaknesses

- **Strength:** it follows the format of a daily meeting the teams already know.[^glossary] **Our reading:** so it is small to add.
- **Weakness:** news passes through a representative.[^glossary] **Our reading:** that person may not have the detail, so those who do should talk directly.
- **Our reading:** it can be adopted without any change to who decides, so it may change little.

The guide to Scrum@Scale keeps the meeting at fifteen minutes or less and calls four or five teams the best size for one group.[^guide] A survey of 4,013 teams compared Scrum of Scrums, as its own category, with other approaches and found only negligible differences in team effectiveness.[^verwijs-2023]

## How to adopt it

**Our reading:** treat the meeting as a trial tied to dependencies you can name, and set it up in five steps.

1. List the dependencies the teams hit in the last two Sprints.
2. Invite one person from each team who works on those parts.
3. Meet after the teams' own daily meetings, for fifteen minutes.
4. Keep a short list of impediments and who will remove each.
5. After a month, check whether the waits got shorter, and stop or change the meeting if not.

## How it goes wrong

- **It reports and does not resolve.** A group in the LeSS authors' story tried Scrum of Scrums meetings, did not find them very effective and agreed to try an open space.[^less-intro]
- **Our reading:** only managers attend and the meeting turns into a progress report upward. The glossary allows technical contributors, Scrum Masters or managers as ambassadors.[^glossary]
- **Our reading:** the backlog of cross-team items grows and nobody has the authority to clear it.

## Problems it addresses

* `cross-team-dependencies`: A meeting of team leaders coordinates the teams that work on one product line. (the proposer's own material)[^papers]

## Problems it is named as not solving

* `priorities-unaligned`: **Our reading:** It coordinates how teams work together and does not order the backlog.
* `late-integration`: **Our reading:** A meeting can report that parts do not fit and cannot join them.

## The rows the chooser weighs

* Fits `team-count=several`: **Our reading:** A few teams can each send one person to a short meeting.
* Strains `team-count=many`: **Our reading:** Many representatives do not fit a short meeting, so meetings have to be nested.
* Strains `team-count=one`: **Our reading:** One team has no one to send.

## Relations

* this used-with [Scrum](scrum.md): It adds a meeting across teams that each run Scrum.
* this part-of [Scrum@Scale](scrum-at-scale.md): Scrum@Scale uses it as the basic unit of scaling.
* this confused-with [Daily Scrum](daily-scrum.md): The Daily Scrum is one team's meeting; this one is made of representatives of several teams.
* [Large-Scale Scrum](large-scale-scrum.md) alternative-to this: Its rules prefer decentralized and informal coordination over centralized coordination.
* [Nexus](nexus.md) derived-from this: Schwaber said the Scrum of Scrums is now part of the Nexus Daily Scrum.
* [Scrum@Scale](scrum-at-scale.md) derived-from this: It groups teams into a Scrum of Scrums that works as a team and holds a scaled Daily Scrum.
* [Spotify Model](spotify-model.md) alternative-to this: The 2012 article says Spotify did not usually hold a Scrum of Scrums; it coordinated on demand, as in one project with a daily sync.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^papers]: Jeff Sutherland (2021). [The Scrum Papers: Nut, Bolts, and Origins of an Agile Framework](http://jeffsutherland.org/scrum/scrumpapers.pdf). Primary source, accessed 2026-12-27.

[^glossary]: Agile Alliance (n.d.). [Agile Glossary, Scrum of Scrums](https://agilealliance.org/glossary/scrum-of-scrums/). Commentary, accessed 2026-12-27.

[^guide]: Jeff Sutherland, Scrum Inc (2022). [The Official Scrum@Scale Guide (English source file in the official repository)](https://raw.githubusercontent.com/scrumatscale/official-guide/master/guide-us-english.tex). Primary source, accessed 2026-12-27.

[^less-intro]: Craig Larman, Bas Vodde (n.d.). [LeSS framework introduction (a chapter of Large-Scale Scrum: More with LeSS)](https://less.works/less/framework/introduction). Commentary, accessed 2026-12-27.

[^verwijs-2023]: Christiaan Verwijs, Daniel Russo (2023). [Do Agile Scaling Approaches Make A Difference? An Empirical Comparison of Team Effectiveness Across Popular Scaling Approaches](https://arxiv.org/abs/2310.06599). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
