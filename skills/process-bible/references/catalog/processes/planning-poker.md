# Planning Poker

`planning-poker` · practice · How a team runs · also called Scrum poker

Team members estimate an item with cards shown at the same moment, then discuss the differences.

* This page as Markdown: https://process-bible.koeda.me/processes/planning-poker.md
* Origin: James Grenning, 2002
* Starter kit: [Start Planning Poker](../kits/planning-poker.md)
* With AI (re-evaluated): A 2026 study reports that language models can predict story points without training data, with moderate correlations.[^shetty-2026]

## Words used here

| Word | What it means here |
|---|---|
| Story | The item being estimated, which the customer reads out before the team discusses it.[^grenning-2002] |
| Estimate | The value a programmer writes on a card. The numbers on Grenning's deck are either ideal programming days or have no unit.[^grenning-2002] **Our reading:** many teams use story points, which are not days. |
| Release planning | The longer-range level of Extreme Programming planning, where the goal is to determine project scope. Grenning's paper presents the game for it.[^grenning-2002] |
| Zero-shot | Asking a language model to estimate without training data.[^shetty-2026] |
| Rank correlation | **Our reading:** a measure of whether two lists put items in a similar order, whatever the actual numbers are. |

## What it solves

- **A meeting that drags.** The paper reports that most estimates took about a minute where they had taken ten to thirty before. It is the author's own observation.[^grenning-2002]
- **A few people do the estimating.** The paper says the whole team plays, not just the most vocal or most senior. Each programmer writes an estimate without discussing it.[^grenning-2002]
- **Knowledge that stays silent.** Among the expected benefits, the glossary lists a chance to use every team member's knowledge, and talk after the reveal that surfaces implementation risks.[^glossary]

## What it does not solve

- **Our reading:** it does not make an estimate accurate. An estimate that everyone agrees on can still be far from the effort the work takes.
- **Precision.** Grenning writes that in release planning the goal is to determine the project scope, and precision of individual estimates is not the goal.[^grenning-2002]
- **Our reading:** which story matters most is a different question.

## When it fits, when it strains

- **Our reading:** it fits when a team meets new kinds of work, because a spread of cards shows where people understand the story differently.
- **Our reading:** it strains when the requirement is unknown, because a number for it looks more certain than it is.
- **Our reading:** it strains when agents do most of the coding, because the effort being estimated may no longer be what decides the delivery date.

## Strengths and weaknesses

- **Our reading:** the talk starts from the disagreement, because the people with the highest and lowest cards speak first.[^grenning-2002][^glossary]
- **Weakness:** the paper raises the concern that important discussions might not happen.[^grenning-2002]
- **Weakness:** in a study, 29 postgraduate students in eight teams estimated over four three-week Sprints. Planning Poker took a median of 24.5 minutes per Sprint estimation, against 15 for Bucket System and 16 for Affinity Estimation.[^pozenel-2023] Accuracy did not differ significantly from Bucket System. With all four Sprints combined, Affinity Estimation was significantly less accurate than Planning Poker, by a small effect.[^pozenel-2023]

## How to adopt it

1. Give each person cards with a small set of values. The paper uses 1, 2, 3, 5, 7, 10 days and infinity.[^grenning-2002]
2. Have the customer read one story and answer questions.[^grenning-2002]
3. Let everyone choose a card in private and show them together.[^grenning-2002]
4. If they differ, hear the highest and lowest, then vote again.[^glossary]
5. If there is still no agreement, defer the story, split it or take the lower estimate.[^grenning-2002]

## How it goes wrong

- **Forced agreement.** The glossary warns that making agreement an obligation risks erasing information about how uncertain the work is.[^glossary]
- **Meetings that last days.** Grenning writes that hearing about days-long Planning Poker meetings makes them cringe.[^grenning-note]
- **Stories too large to judge.** The paper gives a card for infinity: a story over two weeks goes back to be split.[^grenning-2002]
- **Our reading:** the number becomes a promise, and the team pads estimates to protect itself.

## Problems it addresses

* `estimates-unreliable`: Everyone writes an estimate before seeing the others, and the talk that follows focuses on the differences. (the proposer's own material)[^grenning-2002]

## Problems it is named as not solving

* `dates-slip`: **Our reading:** An estimate that the whole team agreed can still be wrong, and the cards do not correct it.
* `requirements-unstatable`: **Our reading:** If nobody can say what a story needs, voting on it does not tell the team.

## The rows the chooser weighs

* Fits `work-type=new-product`: **Our reading:** The differences between cards show where the team understands a story differently.
* Strains `requirements=unknown`: **Our reading:** Numbers for work nobody understands yet give false precision.
* Strains `who-writes-code=mostly-agents`: **Our reading:** The estimate assumes a person's effort, which may no longer be what limits delivery.

## Relations

* this part-of [Release Planning](release-planning.md): Grenning designed it for the estimating step of XP release planning.
* this used-with [User Stories](user-stories.md): The team estimates one story at a time.
* this alternative-to [#NoEstimates](noestimates.md): #NoEstimates looks for ways to decide without estimating each item.
* [Release Planning](release-planning.md) used-with this: It was designed for estimating stories in this meeting.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^grenning-2002]: James W. Grenning (2002). [Planning Poker or How to avoid analysis paralysis while release planning](https://wingman-sw.com/papers/PlanningPoker-v1.1.pdf). Primary source, accessed 2026-12-26.

[^grenning-note]: James W. Grenning (n.d.). [Planning Poker (author's account on the Wingman Software site)](https://wingman-sw.com/articles/planning-poker). Primary source, accessed 2026-12-26.

[^glossary]: Agile Alliance (n.d.). [Agile Alliance Glossary: Planning Poker](https://agilealliance.org/glossary/planning-poker/). Commentary, accessed 2026-12-26.

[^pozenel-2023]: Marko Poženel, Luka Fürst, Damjan Vavpotič, Tomaž Hovelja (2023). [Agile Effort Estimation: Comparing the Accuracy and Efficiency of Planning Poker, Bucket System, and Affinity Estimation methods](https://arxiv.org/abs/2401.16152). Field study or report, accessed 2026-12-26.

[^shetty-2026]: Pranam Prakash Shetty, Adarsh Balakrishnan, Mengqiao Xu, Xiaoyin Xi, Zhe Yu (2026). [Story Point Estimation Using Large Language Models](https://arxiv.org/abs/2603.06276). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
