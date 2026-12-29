---
type: Process
title: Planning Poker
description: Team members estimate an item with cards shown at the same moment, then discuss the differences.
x-pb-id: planning-poker
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-aliases: [Scrum poker]
x-pb-origin:
  by: [James Grenning]
  year: 2002
  source: grenning-2002
x-pb-relations:
  - to: release-planning
    type: part-of
    note: Grenning designed it for the estimating step of XP release planning.
  - to: user-stories
    type: used-with
    note: The team estimates one story at a time.
  - to: noestimates
    type: alternative-to
    note: "#NoEstimates looks for ways to decide without estimating each item."
x-pb-solves:
  - problem: estimates-unreliable
    how: Everyone writes an estimate before seeing the others, and the talk that follows focuses on the differences.
    evidence: origin
    source: grenning-2002
x-pb-does-not-solve:
  - problem: dates-slip
    how: An estimate that the whole team agreed can still be wrong, and the cards do not correct it.
    evidence: reading
  - problem: requirements-unstatable
    how: If nobody can say what a story needs, voting on it does not tell the team.
    evidence: reading
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: The differences between cards show where the team understands a story differently.
    evidence: reading
  - when: { requirements: unknown }
    effect: strains
    why: Numbers for work nobody understands yet give false precision.
    evidence: reading
  - when: { who-writes-code: mostly-agents }
    effect: strains
    why: The estimate assumes a person's effort, which may no longer be what limits delivery.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2026 study reports that language models can predict story points without training data, with moderate correlations.
  source: shetty-2026
x-pb-sources:
  - key: grenning-2002
    title: "Planning Poker or How to avoid analysis paralysis while release planning"
    author: [James W. Grenning]
    year: 2002
    url: https://wingman-sw.com/papers/PlanningPoker-v1.1.pdf
    kind: primary
    accessed: 2026-12-26
  - key: grenning-note
    title: Planning Poker (author's account on the Wingman Software site)
    author: [James W. Grenning]
    year: n.d.
    url: https://wingman-sw.com/articles/planning-poker
    kind: primary
    accessed: 2026-12-26
  - key: glossary
    title: "Agile Alliance Glossary: Planning Poker"
    author: [Agile Alliance]
    year: n.d.
    url: https://agilealliance.org/glossary/planning-poker/
    kind: commentary
    accessed: 2026-12-26
  - key: diebold-2015
    title: What Do Practitioners Vary in Using Scrum?
    author: [Philipp Diebold, Jan-Peter Ostberg, Stefan Wagner, Ulrich Zendler]
    year: 2015
    url: https://arxiv.org/abs/1703.10361
    kind: field
    accessed: 2026-12-26
  - key: pozenel-2023
    title: "Agile Effort Estimation: Comparing the Accuracy and Efficiency of Planning Poker, Bucket System, and Affinity Estimation methods"
    author: [Marko Poženel, Luka Fürst, Damjan Vavpotič, Tomaž Hovelja]
    year: 2023
    url: https://arxiv.org/abs/2401.16152
    kind: field
    accessed: 2026-12-26
  - key: shetty-2026
    title: Story Point Estimation Using Large Language Models
    author: [Pranam Prakash Shetty, Adarsh Balakrishnan, Mengqiao Xu, Xiaoyin Xi, Zhe Yu]
    year: 2026
    url: https://arxiv.org/abs/2603.06276
    kind: field
    accessed: 2026-12-26
x-pb-kit: planning-poker
x-pb-reviewed: 2026-12-26
---
Planning Poker is a way for a team to estimate work together. Each programmer picks an estimate without discussing it, all show their cards at once, and the team talks about any differences.[^grenning-2002] James Grenning wrote it down in April 2002 to cure long release-planning meetings.[^grenning-2002]

## At a glance

![Several estimates of the same story appear at once, spread widely, the highest and lowest explain, and a second round may come out closer together](planning-poker.svg)

Time runs from left to right. Each square is one person's card, and higher means a larger estimate. Cards are turned over together, after everyone has chosen one.[^grenning-2002] If they differ, the team discusses the estimates and may vote again.[^grenning-2002][^glossary]

## Words used here

| Word | What it means here |
|---|---|
| Story | The item being estimated, which the customer reads out before the team discusses it.[^grenning-2002] |
| Estimate | The value a programmer writes on a card. The numbers on Grenning's deck are either ideal programming days or have no unit.[^grenning-2002] **Our reading:** many teams use story points, which are not days. |
| Release planning | The longer-range level of Extreme Programming planning, where the goal is to determine project scope. Grenning's paper presents the game for it.[^grenning-2002] |
| Zero-shot | Asking a language model to estimate without training data.[^shetty-2026] |
| Rank correlation | **Our reading:** a measure of whether two lists put items in a similar order, whatever the actual numbers are. |

## Where it comes from

In 2002, in American Fork, Utah, Grenning was facilitating an XP planning meeting that stalled.[^grenning-note] The Wingman Software site says the two most senior people argued back and forth while the others got a virtual nap.[^grenning-note]

Grenning's paper names two problems: estimates took a long time, and the whole team was not involved. It proposed that the customer read a story, the team discuss it as needed, each programmer write an estimate on a card without discussing it, and all cards turn over together.[^grenning-2002]

An Agile Alliance glossary names Barry Boehm's Wideband Delphi of the 1970s as a forerunner, and says Mike Cohn's book Agile Estimating and Planning popularized Planning Poker in the Scrum community in 2005.[^glossary] Grenning writes that they had forgotten Delphi by 2002, if they had ever known it.[^grenning-note]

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

## How it goes wrong

- **Forced agreement.** The glossary warns that making agreement an obligation risks erasing information about how uncertain the work is.[^glossary]
- **Meetings that last days.** Grenning writes that hearing about days-long Planning Poker meetings makes them cringe.[^grenning-note]
- **Stories too large to judge.** The paper gives a card for infinity: a story over two weeks goes back to be split.[^grenning-2002]
- **Our reading:** the number becomes a promise, and the team pads estimates to protect itself.

## How to adopt it

1. Give each person cards with a small set of values. The paper uses 1, 2, 3, 5, 7, 10 days and infinity.[^grenning-2002]
2. Have the customer read one story and answer questions.[^grenning-2002]
3. Let everyone choose a card in private and show them together.[^grenning-2002]
4. If they differ, hear the highest and lowest, then vote again.[^glossary]
5. If there is still no agreement, defer the story, split it or take the lower estimate.[^grenning-2002]

## How it relates

It belongs to [Release Planning](release-planning.md),[^grenning-2002] and the items are usually [User Stories](user-stories.md).[^glossary] [#NoEstimates](noestimates.md) asks whether the estimate is needed at all.

Six of ten German companies interviewed about their use of Scrum reported using Planning Poker to estimate user stories.[^diebold-2015]

## What changes with AI

- A 2026 preprint tested four language models, without training data, on backlog items from 16 software projects. Its baselines were deep learning models trained on 80% of the data.[^shetty-2026]
- On average, Kimi and DeepSeek scored above the best baseline on both correlation measures. Gemini and the OpenAI model scored below it on linear correlation and above it on rank correlation. The authors call the zero-shot correlations moderate.[^shetty-2026]
- **Our reading:** a model's number does not replace the disagreement that the cards bring out. Ask a model only after the team has shown its own cards.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^grenning-2002]: James W. Grenning (2002). [Planning Poker or How to avoid analysis paralysis while release planning](https://wingman-sw.com/papers/PlanningPoker-v1.1.pdf). Primary source, accessed 2026-12-26.

[^grenning-note]: James W. Grenning (n.d.). [Planning Poker (author's account on the Wingman Software site)](https://wingman-sw.com/articles/planning-poker). Primary source, accessed 2026-12-26.

[^glossary]: Agile Alliance (n.d.). [Agile Alliance Glossary: Planning Poker](https://agilealliance.org/glossary/planning-poker/). Commentary, accessed 2026-12-26.

[^diebold-2015]: Philipp Diebold, Jan-Peter Ostberg, Stefan Wagner, Ulrich Zendler (2015). [What Do Practitioners Vary in Using Scrum?](https://arxiv.org/abs/1703.10361). Field study or report, accessed 2026-12-26.

[^pozenel-2023]: Marko Poženel, Luka Fürst, Damjan Vavpotič, Tomaž Hovelja (2023). [Agile Effort Estimation: Comparing the Accuracy and Efficiency of Planning Poker, Bucket System, and Affinity Estimation methods](https://arxiv.org/abs/2401.16152). Field study or report, accessed 2026-12-26.

[^shetty-2026]: Pranam Prakash Shetty, Adarsh Balakrishnan, Mengqiao Xu, Xiaoyin Xi, Zhe Yu (2026). [Story Point Estimation Using Large Language Models](https://arxiv.org/abs/2603.06276). Field study or report, accessed 2026-12-26.
