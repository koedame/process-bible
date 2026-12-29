# Sprint Retrospective

`sprint-retrospective` · practice · How a team runs · also called Iteration retrospective, Sprint retro, Heartbeat retrospective

The Scrum event that closes a Sprint, where the team looks at how it worked and picks changes to make.

* This page as Markdown: https://process-bible.koeda.me/processes/sprint-retrospective.md
* Origin: Norm Kerth, Alistair Cockburn, 2001
* Starter kit: [Start a Sprint Retrospective](../kits/sprint-retrospective.md)
* With AI (re-evaluated): A 2025 preprint tried a language model for sorting retrospective comments and found that it lost some of them.[^spichkova-2025]

## Words used here

| Word | What it means here |
|---|---|
| Scrum Team | One Scrum Master, one Product Owner and the Developers.[^guide] |
| Sprint Backlog | The Developers' plan for the Sprint, made of its goal, the selected items and the plan for delivering them.[^guide] |
| Definition of Done | The statement of the quality work must reach to be part of the product's usable result.[^guide] The retrospective can inspect the statement itself.[^guide] |
| Iteration | A timebox during which development takes place, usually of fixed length. The glossary treats "iteration retrospective" and "sprint retrospective" as names for the same meeting.[^aa-retro] |
| Headaches | The study's word for recurring problems with retrospectives themselves.[^matthies-2020] |

## What it solves

- **No set time to fix how the team works.** The team inspects individuals, interactions, processes, tools and its Definition of Done, then identifies the most helpful changes.[^guide]
- **Wrong assumptions that stay unexamined.** Assumptions that led the team astray are identified and their origins explored.[^guide]
- **Changes that are agreed and then drift.** The guide asks for the most impactful improvements to be addressed as soon as possible, and allows them into the next Sprint Backlog.[^guide] **Our reading:** putting a change there makes it visible work with a place in the plan.

## What it does not solve

- **Problems between teams.** A study read the minutes of 10 retrospectives held by two of four teams in a large project. Most of the 109 issues and 36 action items stayed at team level.[^dingsoyr-2018]
- **Our reading:** follow-through is not automatic. The event produces a decision to change. Somebody still has to do the work, and the next Sprint's urgent items compete with it.
- **Our reading:** it does not judge the product. Whether the team built the right thing is the subject of the [Sprint Review](sprint-review.md), and a team that skips the Review can improve how it works while users ignore the result.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| One team | fits | **Our reading:** it can decide most changes to its own work and try them at once. |
| Many teams | strains | Short team-level retrospectives in one large project mostly addressed team-level issues; the study's authors suggest project-level ones too.[^dingsoyr-2018] |

## Strengths and weaknesses

In its 13 qualitative case studies, a study of Scrum teams observed that most held a retrospective every Sprint and others less often. Teams that varied the format and theme tended to produce more improvements, in more areas, than teams that repeated one format.[^verwijs-2022]

- **Strength:** the guide makes it the event that concludes every Sprint.[^guide] **Our reading:** looking at how the team works then does not wait for someone to call a meeting.
- **Weakness:** a 2021 review looked at one popular online collection of retrospective activities. Of its 35 activities for gathering data, 30 made no mention of software project data.[^matthies-2021]
- **Weakness:** it costs the whole team's time, and poor execution can get the practice discredited.[^aa-retro]

## How to adopt it

Steps 2 and 3 use formats from the sources cited on them. **Our reading:** steps 1, 4, 5 and 6 are our advice around those formats.

1. Hold it at the end of every Sprint, with the whole Scrum Team.
2. Open by reading Kerth's Prime Directive: "Regardless of what we discover, we understand and truly believe that everyone did the best job they could, given what they knew at the time, their skills and abilities, the resources available, and the situation at hand."[^prime-directive]
3. Follow Derby and Larsen's five phases: set the stage, gather data, generate insights, decide what to do, close.[^matthies-2020]
4. Bring facts from the Sprint, such as what was finished and what waited, along with memories.
5. Choose one or two changes, name who does each, and put them in the next Sprint Backlog.
6. Begin the next retrospective by asking whether they worked.

## How it goes wrong

- **The same issues return.** Identical issues at each retrospective, with no measurable improvement, may signal an empty ritual.[^aa-retro]
- **Talk without action.** Case studies of student and company teams list "All Talk–No Action", with few outcomes that define next steps, among the recurring headaches they observed.[^matthies-2020]
- **People hold back.** A manager's presence, for instance, may inhibit discussion of performance issues.[^aa-retro]
- **Too many or too few actions.** The glossary calls it a mistake to have too few or too many, and says one or two improvement ideas per iteration may well be enough.[^aa-retro]

In the same case studies, the authors judged that a chosen activity remedied the targeted headache in 9 of 10 attempts. Three of 18 uses of an activity also brought new headaches. The studies covered six Scrum teams, four of them student teams.[^matthies-2020]

## Problems it addresses

* `no-regular-improvement`: A fixed event at the end of every Sprint asks which changes would most improve how the team works. (the proposer's own material)[^guide]

## Problems it is named as not solving

* `cross-team-dependencies`: In one large project, two teams' retrospective minutes held mostly team-level issues and actions. (a study or report)[^dingsoyr-2018]

## The rows the chooser weighs

* Fits `team-count=one`: **Our reading:** One team can decide most changes to its own way of working and try them in the next Sprint.
* Strains `team-count=many`: In one large project, retrospectives held team by team mostly stayed with issues inside the team. (a study or report)[^dingsoyr-2018]

## Relations

* this part-of [Scrum](scrum.md): It is one of the events the Scrum Guide defines.
* this part-of [Sprint](sprint.md): It concludes the Sprint.
* this confused-with [Sprint Review](sprint-review.md): The Review looks at what was built, the Retrospective at how the team worked.
* this implements [Manifesto for Agile Software Development](manifesto-for-agile-software-development.md): One of the principles behind the Manifesto asks the team to reflect at regular intervals and adjust.
* [After Action Review](after-action-review.md) confused-with this: Both look back, but an after action review starts from what was supposed to happen in a particular action.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^aa-retro]: Agile Alliance (n.d.). [Agile Alliance Glossary: Heartbeat Retrospective](https://agilealliance.org/glossary/heartbeat-retrospective/). Commentary, accessed 2026-12-26.

[^prime-directive]: Agile Retrospective Resource Wiki (2019). [The Prime Directive (Agile Retrospective Resource Wiki)](https://retrospectivewiki.org/index.php?title=The_Prime_Directive). Commentary, accessed 2026-12-26.

[^matthies-2020]: Christoph Matthies, Franziska Dobrigkeit (2020). [Towards Empirically Validated Remedies for Scrum Retrospective Headaches](https://arxiv.org/abs/1910.08763). Field study or report, accessed 2026-12-26.

[^matthies-2021]: Christoph Matthies, Franziska Dobrigkeit (2021). [Experience vs Data: A Case for More Data-informed Retrospective Activities](https://arxiv.org/abs/2101.01528). Commentary, accessed 2026-12-26.

[^dingsoyr-2018]: Torgeir Dingsøyr, Marius Mikalsen, Anniken Solem, Kathrine Vestues (2018). [Learning in the Large - An Exploratory Study of Retrospectives in Large-Scale Agile Development](https://arxiv.org/abs/1805.10310). Field study or report, accessed 2026-12-26.

[^verwijs-2022]: Christiaan Verwijs, Daniel Russo (2022). [A Theory of Scrum Team Effectiveness](https://arxiv.org/abs/2105.12439). Field study or report, accessed 2026-12-26.

[^spichkova-2025]: Maria Spichkova, Hina Lee, Kevin Iwan, Madeleine Zwart, Yuwon Yoon, Xiaohan Qin (2025). [Agile Retrospectives: What went well? What didn't go well? What should we do?](https://arxiv.org/abs/2504.11780). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
