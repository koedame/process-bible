# A3 problem solving

`a3-problem-solving` · workflow · Steering and improving · also called A3, A3 report, A3 thinking

Working a problem through on a single A3 sheet, from the current state and root cause to the actions and their check.

* This page as Markdown: https://process-bible.koeda.me/processes/a3-problem-solving.md
* Origin: Toyota, 1978
* Starter kit: [Start A3 problem solving](../kits/a3-problem-solving.md)
* With AI (no-change-reported): A co-author of the A3 book wrote in 2026 that the core thinking pattern has not changed, and that AI tools grounded in sound problem-solving logic and good examples can help people see gaps in their logic.[^smalley-ai]

## Words used here

| Word | What it means here |
|---|---|
| Current condition | What happens now, as the author observed it, set down before any action is proposed. The page also calls it the current state.[^smalley-a3] |
| Countermeasure | An action in response to a root cause, followed by a check that it worked.[^smalley-a3] **Our reading:** elsewhere you might call it a fix or a solution. The word leaves room to try another if the check fails. |

## What it solves

- **Scattered reasoning.** The whole project must fit on one sheet, which forces the team to keep to the essentials.[^lovgren]
- **Unclear method.** A healthcare project used a nine-step A3 to take work from reason for action to experiments and outcomes.[^meyer]
- **Unfamiliar ground.** The thesis says it is useful when the team lacks knowledge in the field and needs its thinking laid out.[^lovgren]

## What it does not solve

- **Lack of capacity.** In the cancer hospital project, referrals rose and two staff had too little time to take on larger increases.[^meyer]
- **Sustaining the gain.** The authors say gains at 90 days were limited by the clinical time the two specialists had, and that larger changes would be needed to sustain long-term improvement.[^meyer]
- **Our reading:** the sheet does not find the root cause; people who know the work do.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A harder or recurring problem, a safety issue or a major breakdown | fits | Smalley says these are the kinds that get an A3 report at Toyota.[^smalley-qa] |
| An easy problem that observation and asking why can solve | strains | Smalley says such problems probably will not get a report every time, because the return does not warrant the effort.[^smalley-when] |
| A recurring process problem with a number to watch | fits | **Our reading:** the before and after can be compared. |
| A goal that cannot yet be stated | strains | **Our reading:** there is no gap to analyze. |
| No time to run experiments | strains | The hospital team left some root causes unaddressed for lack of time and resources.[^meyer] |

## Strengths and weaknesses

A cancer hospital team ran a 12-month project with A3. New patient referrals rose from a mean of 10 to 24 a month, and counseling sessions from 74 to 84.[^meyer] The authors say the results may not generalize, and the team also had a Lean coach.[^meyer] **Our reading:** there was no control group. Counseling varied, with a large rise only at the 60-day follow-up.[^meyer]

A 2009 abstract calls A3 useful for healthcare, but it rests on a hypothetical case.[^lee-kuo] **Our reading:** treat claims of effect as weakly supported.

- **Our reading:** a colleague can read the whole argument in a few minutes and challenge it.
- **Our reading:** a tidy sheet can also hide thin evidence.

## How to adopt it

1. Write the background, the current condition and the problem.[^smalley-a3] Show the current condition with sketches, charts or process maps.[^smalley-a3]
2. Set a goal that can be checked, then analyze root causes.[^smalley-a3]
3. Write countermeasures and an implementation plan, saying who does what by when.[^smalley-a3]
4. Discuss drafts with a manager or mentor, who asks questions and does not hand out answers.[^smalley-a3] Expect several revisions.[^smalley-a3]
5. Compare before and after on the same measure, standardize what worked and follow up on the rest.[^smalley-a3]

## How it goes wrong

Smalley listed common mistakes from his own observation, among them these.[^smalley-mistakes]

- **An answer in search of a problem.** The solution is chosen first.[^smalley-mistakes][^smalley-a3]
- **Too large a start.** A first assignment has too wide a scope.[^smalley-mistakes]
- **All text.** The sheet does not show the process or situation.[^smalley-mistakes]
- **Shallow analysis.** It does not reach cause and effect.[^smalley-mistakes]
- **A goal that is really an action.** Fuzzy goals cannot be checked.[^smalley-mistakes][^smalley-a3]
- **No comparison.** The check lacks a relevant before and after.[^smalley-mistakes]

## Problems it addresses

* `no-regular-improvement`: A sheet gives a team a fixed path from the problem to experiments, a check and the next cycle. (a study or report)[^meyer]

## Problems it is named as not solving

* `team-overload`: In one project, referrals rose while the number of staff stayed the same, and there was not enough time for the volume. (a study or report)[^meyer]

## The rows the chooser weighs

* Fits `work-type=maintenance-operations`: **Our reading:** Recurring process problems can be written down with a current state and measured again.
* Strains `requirements=unknown`: **Our reading:** The sheet starts from a gap between a current and a target state, which needs a target you can state.

## Relations

* this implements [PDCA / PDSA cycle](pdca-pdsa-cycle.md): The sheet's sections follow planning, doing, checking and acting.
* this part-of [Toyota Production System](toyota-production-system.md): A co-author of the book on A3 thinking says A3 became a standard format for planning and problem reports at Toyota.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^smalley-a3]: Art Smalley (2026). [A3 (Art of Lean glossary)](https://artoflean.com/reference/a3/). Primary source, accessed 2026-12-27.

[^smalley-when]: Art Smalley (2011). [When to Write an A3 Report](https://artoflean.com/articles/when-to-write-an-a3-report/). Primary source, accessed 2026-12-27.

[^smalley-mistakes]: Art Smalley (2011). [Common Mistakes in A3 Report Writing](https://artoflean.com/articles/common-mistakes-in-a3-report-writing/). Primary source, accessed 2026-12-27.

[^smalley-qa]: Art Smalley (n.d.). [Does Everyone in Toyota Write A3 Reports for Problem Solving?](https://artoflean.com/gemba-coach/does-toyota-write-a3-reports-for-every-problem/). Primary source, accessed 2026-12-27.

[^smalley-ai]: Art Smalley (2026). [The A3 Book That Was Too Small for an A3](https://artoflean.com/articles/the-a3-book-that-was-too-small-for-an-a3/). Primary source, accessed 2026-12-27.

[^lovgren]: Lucas Lövgren, Tim Thomsen (2022). [Standardizing and optimizing workflows using digital tools (bachelor's thesis, Blekinge Institute of Technology)](https://www.diva-portal.org/smash/get/diva2:1664237/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^meyer]: Colleen Meyer, Sara Mitra, Ellen Ruebush, Laurel Sisler, Kyle Wang, Adam O. Goldstein (2020). [A Lean Quality Improvement Initiative to Enhance Tobacco Use Treatment in a Cancer Hospital](https://www.mdpi.com/1660-4601/17/6/2165). Field study or report, accessed 2026-12-27.

[^lee-kuo]: Te-Shu Lee, Mu-Hsing Kuo (2009). [Toyota A3 Report: A Tool for Process Improvement in Healthcare (abstract)](https://api.crossref.org/works/10.3233/978-1-58603-979-0-235). Commentary, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
