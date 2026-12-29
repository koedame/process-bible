# Mob Programming

`mob-programming` · practice · Building it right · also called mobbing

A whole team builds one item together around a single computer, and its members take turns at the keyboard.

* This page as Markdown: https://process-bible.koeda.me/processes/mob-programming.md
* Origin: Woody Zuill, Hunter Industries development team, 2011
* Starter kit: [Start Mob Programming](../kits/mob-programming.md)
* With AI (no-change-reported): The 2014 report and the 2018 and 2021 studies cited here do not discuss AI assistants.[^stahl-2021]

## Words used here

| Word | What it means here |
|---|---|
| Drive | To do the typing. An idea reaches the computer only through the hands of someone other than its author.[^zuill-2014] |
| Navigate | **Our reading:** to discuss and decide what to do while the driver types. |
| Rotate | To pass the keyboard to the next person when the timer says so.[^zuill-2014] |
| One-piece flow | **Our reading:** finishing one item before starting the next. The term comes from lean work. |
| Retrospective | **Our reading:** a regular meeting where the team looks back at how it works and picks what to change. |

## What it solves

- **Recurring team problems.** Zuill reports that many problems faded without being targeted, and his categories include poor communication, poor decision making, technical debt and task switching.[^zuill-2014]
- **Too much started at once.** Zuill credits limited work in progress and one-piece flow for part of the gains.[^zuill-2014] A second team reports fewer items in progress with daily mobbing.[^buchan-2018]
- **Knowledge held in specialties.** That team's developers moved from a clear split between front end and back end to working in almost any area.[^buchan-2018]
- **Uneven habits.** The same team reports a consistent coding style and tool use, to the point that it became hard to tell who had written a piece of code.[^buchan-2018]

## What it does not solve

- **Reactive work.** In a study of one team, support was judged unsuited to the mob, and a rotating supporting pair took it on.[^stahl-2021]
- **A measured rise in output.** The interviewees rated productivity about the same or slightly higher, and the authors believe any gain was modest. Quantitative evidence was lacking.[^stahl-2021]
- **Our reading:** mobbing puts one team on one item and gives no method for work that crosses teams.
- **Our reading:** spoken review leaves no trace for an auditor.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Complex or risky code | fits | One team mobbed when code was highly complex or an error would have high impact, and not for a simple UI change.[^buchan-2018] |
| Refactoring, or a start where nobody knows how to begin | fits | The same team found mobbing effective for refactoring and used it to begin complex work.[^buchan-2018] |
| Small, contained tasks | strains | The interviewees in a second study unanimously judged these inefficient to do as a mob.[^stahl-2021] |
| Customer support | strains | The same study found support unsuited because it calls for quick reaction.[^stahl-2021] |
| A surrounding organization with processes not built for a mob | strains | A second study says this of an organization of many dozens of teams.[^stahl-2021] |
| Owners who expect several features at once | strains | In that team, such expectations from its feature owners clashed with the mob's focus on one task.[^stahl-2021] |
| Customers close at hand | fits | Zuill's team did almost all work together, including work with its internal customers.[^zuill-2014] |

## Strengths and weaknesses

- **Strength:** less waiting. In interviews, one team's members named the mob's shared competence as a reason for shorter lead times.[^stahl-2021]
- **Weakness:** speed at first. In one team code came more slowly at the start, for example when someone knew little of the area.[^buchan-2018]
- **Weakness:** size. Above four people, members of that team often left the mob because they felt they contributed little.[^buchan-2018]
- **Weakness:** the evidence is thin. A 2021 paper found that much of the literature was experience reports and that quantitative data was lacking.[^stahl-2021]

In an online survey of 82 mob programming practitioners, 89% picked learning from others as a benefit and 79% picked better code quality.[^buchan-2018] The respondents were invited mostly by word of mouth.[^buchan-2018] All of them practiced mobbing and reported their own views, so the survey does not show that it beats another way of working.

Zuill reports about ten times as many projects delivered in the year after adoption as in the year before. He does not claim this would repeat elsewhere. The earlier method was a phased waterfall with developers working alone on separate projects, and the count ignores project size.[^zuill-2014]

## How to adopt it

Steps 1, 3, 4 and 5 follow Zuill's report.[^zuill-2014] Step 2 follows the lessons of Buchan and Pearl, who also found two-hour sessions a good maximum.[^buchan-2018]

1. Ask the team, and leave each person free to work alone.
2. Set up one dedicated computer, a large screen everyone can see and room to sit.
3. Pick one item. One person drives; an idea reaches the computer only through someone else's hands.
4. Rotate on a timer. Zuill suggests much shorter turns than 15 minutes for beginners.
5. Hold regular retrospectives and change one or two things at a time.

## How it goes wrong

- **Spectators.** When the expert drives too long, the others can easily turn passive. Buchan and Pearl note that it would also have been easy to keep the novice off the keyboard.[^buchan-2018]
- **A split team.** In one study conflicts rose, some members withdrew, and interviewees acknowledged that the team was "a mob with a number of satellites". Most did not see the conflicts as necessarily bad.[^stahl-2021]
- **Amplified friction.** Two people who had avoided each other could no longer do so.[^buchan-2018]
- **Exhaustion.** Accounts differ. Some interviewees were exhausted, others found it relaxing between rotations.[^stahl-2021]
- **Forced participation.** Zuill's team did not require anyone to join, and each member kept a private work area.[^zuill-2014]
- **Shallow learning.** One interview result raised the chance that being "spoon-fed" in a mob leads to a more passive way of learning. The authors leave this open.[^stahl-2021]

## Problems it addresses

* `knowledge-silos`: In one team, developers who mobbed gained broader knowledge of the system. (a study or report)[^buchan-2018]
* `too-much-wip`: The team delivers one work item at a time. (the proposer's own material)[^zuill-2014]
* `review-queues`: One team did not require a pull request review for code written in a mob, since review had happened during the coding. (a study or report)[^buchan-2018]
* `work-waits-in-queues`: Practitioners in one team said the mob cut waiting for input from domain experts. (a study or report)[^stahl-2021]

## Problems it is named as not solving

* `unplanned-work-interrupts`: One team found support requests unsuited to the mob and set a rotating pair aside to handle them. (a study or report)[^stahl-2021]
* `cross-team-dependencies`: **Our reading:** It concentrates one team on one item and says nothing about ordering work between teams.
* `compliance-evidence`: **Our reading:** Review by talking leaves no record of who checked which change unless the team writes one.

## The rows the chooser weighs

* Fits `customer-access=continuous`: Zuill's team did almost all its work together with internal customers it calls Partners. (the proposer's own material)[^zuill-2014]
* Fits `cost-of-late-change=high`: One team chose the mob when code was very complex or an error would have a large impact. (a study or report)[^buchan-2018]
* Strains `work-type=maintenance-operations`: One team found customer support unsuited to the mob because it needs quick reaction. (a study or report)[^stahl-2021]
* Strains `team-count=many`: In one study the processes of a surrounding organization of many dozens of teams were not adapted to the mob. (a study or report)[^stahl-2021]

## Relations

* this derived-from [Pair Programming](pair-programming.md): Zuill's 2014 report calls it an evolutionary step beyond the pair programming of Extreme Programming.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^zuill-2014]: Woody Zuill (2014). [Mob Programming – A Whole Team Approach](https://www.agilealliance.org/wp-content/uploads/2015/12/ExperienceReport.2014.Zuill_.pdf). Primary source, accessed 2026-12-27.

[^buchan-2018]: Jim Buchan, Mark Pearl (2018). [Leveraging the Mob Mentality: An Experience Report on Mob Programming](https://arxiv.org/abs/1907.11352). Field study or report, accessed 2026-12-27.

[^stahl-2021]: Daniel Ståhl, Torvald Mårtensson (2021). [Mob Programming: From Avant-Garde Experimentation to Established Practice](https://www.diva-portal.org/smash/get/diva2:1585906/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
