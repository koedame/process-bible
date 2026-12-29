# OKR

`okr` · management-cycle · Steering and improving · also called Objectives and Key Results

A goal cycle in which teams state objectives, give each a few measurable key results, and check and grade them at set times.

* This page as Markdown: https://process-bible.koeda.me/processes/okr.md
* Origin: Andy Grove, John Doerr, 1975
* Starter kit: [Start OKRs](../kits/okr.md)
* With AI (no-change-reported): The sources cited here do not describe how AI changes OKR.[^rework]

## Words used here

| Word | What it means here |
|---|---|
| Outcomes | The results or impact of work. A key result names one, not the activity that was meant to produce it.[^rework] |
| Grade | A score given to each key result at the end of the cycle. At Google it usually runs from 0.0 to 1.0.[^rework] **Our reading:** it rates the result, not a person. |
| Check-ins | **Our reading:** short looks at progress during the quarter, before the final grade, while a team can still change course. |
| Stretch goals | Goals set just beyond what seems possible, so that reaching most of one can count as success.[^rework] |

## What it solves

- **Teams pulling in different directions.** OKRs are public to everyone, and the objectives of a team should connect to at least one of the organization's.[^rework]
- **Activity mistaken for progress.** Key results describe outcomes. Words such as "consult" or "analyze" signal that an activity was written down instead.[^rework]
- **Goals that are never looked at again.** A review at set times grades each key result and feeds the next cycle.[^rework]

## What it does not solve

- **Shifting priorities from above.** In a study of one large software company, some respondents felt that leaders could change a priority at will, which made alignment seem futile.[^butler-2023]
- **Missing data.** Data access and data pipelines were among the main challenges reported in that study.[^butler-2023]
- **Our reading:** it does not choose the work. Two teams can write measurable key results for objectives that do not matter.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many teams that depend on each other | fits | Public objectives show what other teams are working on.[^rework] |
| Routine operations | strains | **Our reading:** a quarterly objective has little to say about keeping a service running. |
| Managers cannot turn goals into team measures | strains | More than half of surveyed managers reported not being very effective at this.[^butler-2023] |

## Strengths and weaknesses

- **Strength:** the grades are meant to inform the next cycle, and they are not the same as an employee evaluation.[^rework]
- **Weakness:** stretch goals are easy to misread. The guide puts the sweet spot at a grade of 60% to 70% and lists unclear messaging about this as a trap.[^rework]
- **Our reading:** writing good key results takes practice. Teams that start by grading people on them will set easy ones.

A survey of 512 engineers and program managers found that teams reporting higher OKR maturity also reported more experimentation and rapid iteration. This is a correlation inside one company, and it does not show that OKR causes either.[^butler-2023]

## How to adopt it

1. Write three to five objectives for the quarter, with about three key results each.[^rework]
2. Publish them where every team can read them.[^rework]
3. Connect the objectives of each team to at least one of the organization's.[^rework]
4. Check progress during the quarter and abandon objectives that are clearly not going to happen.[^rework]
5. Grade at the end and use low grades as data, not as blame.[^rework]

## How it goes wrong

- **Sandbagging.** Teams set objectives they can meet without using all their capacity.[^rework]
- **Business as usual.** The list repeats work that would happen anyway.[^rework]
- **Task lists.** The guide warns that OKRs are not a shared to-do list.[^rework]
- **Goal setting treated as easy.** In the study, creating and setting OKRs was by far the most reported challenge.[^butler-2023]

## Problems it addresses

* `priorities-unaligned`: Objectives are published to everyone, and the objectives of a team should connect to at least one objective of the organization. (a study or report)[^rework]
* `goals-disconnected-from-features`: Each key result is meant to state a measurable outcome, not an activity. (a study or report)[^rework]

## Problems it is named as not solving

* `scope-priority-fights`: Some study respondents felt leaders could change priorities at will, which made alignment seem futile. (a study or report)[^butler-2023]

## The rows the chooser weighs

* Fits `team-count=many`: Published objectives let teams see what others are working on. (a study or report)[^rework]
* Strains `work-type=maintenance-operations`: **Our reading:** Routine work has few outcomes that change from one quarter to the next.

## Relations

* this alternative-to [Hoshin Kanri](hoshin-kanri.md): Both pass goals down an organization and review them on a cycle.

## Comparisons, combinations and tools

* Comparison: [OKR and Hoshin Kanri](../compare/okr-vs-hoshin-kanri.md)

## Sources

[^rework]: The re:Work Editorial Team (2016). [Set goals with OKRs](https://rework.withgoogle.com/intl/en/guides/set-goals-with-okrs). Field study or report, accessed 2026-12-27.

[^butler-2023]: Jenna Butler, Thomas Zimmermann, Christian Bird (2023). [Objectives and Key Results in Software Teams: Challenges, Opportunities and Impact on Development](https://arxiv.org/abs/2311.00236). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
