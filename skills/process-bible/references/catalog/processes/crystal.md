# Crystal

`crystal` · framework · How a team runs · also called Crystal Clear, Crystal methods, Crystal family

A family of lightweight methods, chosen by how many people a project coordinates and what a defect could cost.

* This page as Markdown: https://process-bible.koeda.me/processes/crystal.md
* Origin: Alistair Cockburn, 1998
* Starter kit: [Start Crystal Clear](../kits/crystal.md)
* With AI (no-change-reported): The author's 2024 article on Crystal does not mention AI.[^article]

## Words used here

| Word | What it means here |
|---|---|
| Methodology | The conventions people agree to follow.[^slides] **Our reading:** a reader may take it to mean a published rulebook. Here each team has its own and changes it. |
| Weight | **Our reading:** how much a methodology asks of a team, in roles, documents, rules and checks. The design principles treat weight as costly and add it with project size and distance.[^slides] |
| Ceremony | **Our reading:** the amount of formal checking and written proof the team takes on. It rises with criticality,[^slides] and the word does not mean ritual meetings here. |
| Criticality | What a defect could cost: comfort (C), discretionary money (D), essential money (E) or life (L).[^review] So E8 means a project of up to eight people at the essential money level. |
| Color | The mark of a family member: Clear, Yellow, Orange or Red.[^slides] The darker the color, the heavier the methodology.[^review] **Our reading:** a color does not rate how good a methodology is. |
| Reflection workshop | A meeting of about an hour a month that lists what to keep, what to try and the ongoing problems.[^slides] **Our reading:** Scrum teams know a similar event as a retrospective. |

## What it solves

- **One process forced on every project.** The design principles add methodology weight with project size and distance, and ceremony with criticality. They also treat weight as costly.[^slides]
- **Long waits for working software.** The first of seven properties of successful projects is frequent delivery. The check for it asks whether users received running, tested, usable functions at least twice in the last six months.[^slides]
- **Habits that nobody revisits.** A reflection workshop takes about an hour a month: list what to keep, what to try and the ongoing problems, then post the chart where people see it.[^slides]
- **Questions that wait.** The properties include close communication and easy access to expert users, with a check that an expert answers in less than three days.[^slides]

The other properties are personal safety, focus, and a technical environment with automated tests, configuration management and frequent integration.[^slides]

## What it does not solve

- **How to do the development work.** A 2002 review found that Crystal Clear and Crystal Orange define no specific practices or techniques for the team's software tasks.[^review] The 2020 slides leave techniques to the team's choice, with a starter set.[^slides] **Our reading:** a team has to bring its own skill in design, review and testing.
- **Large groups.** The author's 2024 article gives three colors, for up to about 50 people, and says that beyond this "you're on your own".[^article] His 2020 slides mark up to 100 people as Red on the scale.[^slides]
- **Life-critical systems.** The 2002 review says Crystal Clear lacks system validation elements and is not suitable for them.[^review]
- **Our reading:** the scale does not say what to build. You need to know how many people will do the work, and what is at stake, before you can use it.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| One co-located team of 3 to 10 | fits | Crystal Clear is written for this: one room or adjacent offices, a sponsor, a senior designer, designer-programmers and a part-time user.[^slides] |
| Small team, loss limited to comfort or money | fits | The slides place Clear on the C, D and E levels, up to 10 people.[^slides] |
| Several teams, more than about 50 people | strains | The 2024 article describes no color for it.[^article] The 2020 scale marks up to 100 as Red.[^slides] |
| A defect can cost lives | strains | The family did not cover such projects in 2002.[^review] |
| Users or experts rarely available | strains | **Our reading:** viewings and quick answers both depend on them. |

The sources differ on the size of Clear. The 2002 review gives up to six developers at the discretionary-money level. It says that more communication and testing can stretch Clear to E8 or D10 projects.[^review] The 2020 slides give 3 to 10 co-located people.[^slides] For delivery, the review gives every two to three months,[^review] and the slides every month or two.[^slides]

## Strengths and weaknesses

- **Strength:** the 2002 review found Crystal the only one of the methods it analyzed to state design principles for tailoring by project size and criticality.[^review]
- The author writes that describing Crystal by properties lets a team follow its own path to them.[^article] This is his view of his own method, and we opened no study that tests it.
- **Weakness:** the 2002 review judged it too early to assess, with two of four suggested methods written. It found no research beyond the author's continuing work.[^review]
- **Our reading:** a new team has few accounts to learn from. The author writes that Crystal has been used successfully since 1998 and that its users don't have much to say except "It works."[^article]

## How to adopt it

1. Place the project on the scale: how many people, and what a defect can lose.[^slides]
2. For a small team, seat everyone in one room or adjacent offices and name a sponsor, a senior designer and a part-time user.[^slides]
3. Start with three properties: deliver every month or two, sit next to each other, and hold a reflection workshop monthly.[^slides]
4. Then add personal safety, focus, access to expert users, configuration management, automated tests and frequent integration.[^slides]
5. At each workshop, change the team's conventions to fit what you learned.[^slides]

## How it goes wrong

- **The documents feel heavy.** In a university course that used a slightly modified Crystal Clear, students found the structure of the work products helpful but somewhat burdensome at the analysis milestone. Some called the work products busy work.[^jones] The case's author says the course's 31 separately graded assignments could easily have been mistaken for excessive documentation.[^jones]
- **Missing examples.** Some students in the same course, working from a draft of the book and the instructor's slides, found too few examples of the work products.[^jones]
- **Our reading:** a team sets its level of checking by headcount and ignores criticality. The sign is a billing system run with the same checks as an internal tool.
- **Our reading:** the monthly workshop produces a chart and nobody changes anything. The sign is the same problem listed three months running.

The course is the one outside use we opened. It ran in spring 2003 with seven teams in two sections, and the case's author reports that all seven deployed working code that met or exceeded client expectations.[^jones] The suggestion to use Crystal Clear came from a monthly agile group that Cockburn hosted.[^jones] The case reports no comparison group.

## Problems it addresses

* `one-size-process`: It adds methodology weight as a project grows in size and distance, and ceremony as its criticality rises. (the proposer's own material)[^slides]
* `releases-rare`: Its first property is frequent delivery of running, tested functions to users. (the proposer's own material)[^slides]
* `no-regular-improvement`: The team holds a reflection workshop about once a month to keep or change its working habits. (the proposer's own material)[^slides]
* `stakeholder-feedback-late`: To get started it sets delivery every month or two, and one of its properties is easy access to expert users. (the proposer's own material)[^slides]

## Problems it is named as not solving

* `code-health-declines`: A 2002 review found that Crystal Clear and Crystal Orange define no specific development practices for the team's software tasks. (a study or report)[^review]
* `cross-team-dependencies`: **Our reading:** Its author's 2024 article describes three colors, for teams up to about 50 people, and leaves larger groups on their own.

## The rows the chooser weighs

* Fits `team-count=one`: Crystal Clear is written for a single co-located team of 3 to 10 people. (the proposer's own material)[^slides]
* Strains `team-count=many`: The 2024 article describes Clear, Yellow and Orange for up to about 50 people and tells larger groups they are on their own. (the proposer's own material)[^article]
* Strains `customer-access=milestones-only`: **Our reading:** The method expects expert users who answer questions within days.

## Relations

* this used-with [Extreme Programming](extreme-programming.md): A 2002 review says Crystal allows practices from Extreme Programming to replace some of its own.
* this used-with [Scrum](scrum.md): A 2002 review says Crystal allows practices from Scrum to replace some of its own.
* [Manifesto for Agile Software Development](manifesto-for-agile-software-development.md) derived-from this: Its history names representatives of Crystal among those at the meeting that produced it.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^article]: Alistair Cockburn (2024). [Crystal, the Un-Methodology](https://alistaircockburn.com/Articles/Crystal-the-un-methodology). Primary source, accessed 2026-12-26.

[^slides]: Alistair Cockburn (2020). [Crystal: The Un-Methodology (slides)](https://alistaircockburn.com/Talk%20Crystal%20the%20un-methodology.pdf). Primary source, accessed 2026-12-26.

[^review]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)](https://arxiv.org/abs/1709.08439). Field study or report, accessed 2026-12-26.

[^jones]: Christopher G. Jones (2003). [Integrating Agile Development Methodologies into the Project Capstone – A Case Study](https://iscap.us/proceedings/isecon//2003/2213/ISECON.2003.Jones.pdf). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
