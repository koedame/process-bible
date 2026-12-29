---
type: Process
title: Planning Game
description: Extreme Programming's way of planning, in which the customer chooses scope and dates from estimates that programmers give.
x-pb-id: planning-game
x-pb-kind: practice
x-pb-layer: team-cadence
x-pb-origin:
  by: [Kent Beck]
  year: 1999
  source: abrahamsson-2002
x-pb-relations:
  - to: extreme-programming
    type: part-of
    note: Jeffries lists the planning game among the core practices of XP.
  - to: release-planning
    type: confused-with
    note: Don Wells writes that the release planning meeting was called the planning game.
  - to: user-stories
    type: used-with
    note: Stories are the items the customer chooses between in the game.
x-pb-solves:
  - problem: scope-priority-fights
    how: The customer decides what matters most, and programmers supply the estimates the decision rests on.
    evidence: origin
    source: wells-release
  - problem: plan-cannot-change
    how: The customer chooses again for every iteration, and the release plan is revised regularly.
    evidence: origin
    source: jeffries-xp
x-pb-does-not-solve:
  - problem: estimates-unreliable
    how: Ron Jeffries wrote in 2019 that, as he recalls, XP's story estimates came to be called points, that he thinks points are frequently misused, and that not using story estimates at all can avoid many pitfalls.
    evidence: origin
    source: jeffries-points
  - problem: user-needs-unknown
    how: It orders the stories the customer brings and gives no method for studying the people who will use the software.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: Wells presents XP, which includes this practice, as an answer to requirements that keep changing.
    evidence: origin
    source: wells-when
  - when: { customer-access: milestones-only }
    effect: strains
    why: In a study of two XP projects, a suitable customer appeared to be above all one who was active and present in the planning game and accepted continuous releases.
    evidence: field
    source: karlstrom-2006
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: The game trades scope against date, and a contract that fixes both leaves the customer only the order of the work to choose.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A 2026 study tests language models on estimating story points for backlog items.
  source: shetty-2026
x-pb-sources:
  - key: wells-when
    title: When should Extreme Programming be Used?
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/when.html
    kind: primary
    accessed: 2026-12-27
  - key: abrahamsson-2002
    title: "Agile Software Development Methods: Review and Analysis"
    author: [Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta]
    year: 2002
    url: https://arxiv.org/abs/1709.08439
    kind: commentary
    accessed: 2026-12-27
  - key: wells-release
    title: Release Planning (extremeprogramming.org)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/planninggame.html
    kind: primary
    accessed: 2026-12-26
  - key: wells-iteration
    title: Iteration Planning (extremeprogramming.org)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/iterationplanning.html
    kind: primary
    accessed: 2026-12-26
  - key: jeffries-xp
    title: What is Extreme Programming?
    author: [Ron Jeffries]
    year: 2011
    url: https://ronjeffries.com/xprog/what-is-extreme-programming/
    kind: primary
    accessed: 2026-12-26
  - key: jeffries-points
    title: Story Points Revisited
    author: [Ron Jeffries]
    year: 2019
    url: https://ronjeffries.com/articles/019-01ff/story-points/Index.html
    kind: primary
    accessed: 2026-12-26
  - key: rumpe-2002
    title: Quantitative Survey on Extreme Programming Projects (XP2002)
    author: [Bernhard Rumpe, Astrid Schröder]
    year: 2002
    url: https://arxiv.org/abs/1409.6599
    kind: field
    accessed: 2026-12-26
  - key: karlstrom-2006
    title: Integrating Agile Software Development into Stage-Gate Managed Product Development (Empirical Software Engineering 11(2))
    author: [Daniel Karlström, Per Runeson]
    year: 2006
    url: https://lup.lub.lu.se/search/files/2751634/4814810.pdf
    kind: field
    accessed: 2026-12-26
  - key: shetty-2026
    title: Story Point Estimation Using Large Language Models
    author: [Pranam Prakash Shetty, Adarsh Balakrishnan, Mengqiao Xu, Xiaoyin Xi, Zhe Yu]
    year: 2026
    url: https://arxiv.org/abs/2603.06276
    kind: field
    accessed: 2026-12-26
x-pb-kit: planning-game
x-pb-reviewed: 2026-12-27
---
The Planning Game is the planning process of Extreme Programming (XP). Programmers estimate the effort the customer's stories need, and the customer then decides the scope and timing of releases.[^abrahamsson-2002]

## At a glance

![Planning Game on a time axis with a customer lane and a programmer lane: estimates go up and the customer chooses a release; chosen stories go down, task totals come back and the customer may put a story off; the work done sets the next iteration's limit](planning-game.svg)

Time runs from left to right. In release planning the programmers estimate each story and the customer chooses which stories make up the release.[^wells-release] Each iteration starts with the customer choosing stories from it. The programmers split them into tasks, sign up and estimate. If the tasks add up to more than the team got done last time, the customer puts a story off. What the team completes sets the limit for the next iteration.[^wells-iteration]

## What people mean by it

The sources use the name for different amounts of XP's planning.[^wells-release][^jeffries-xp]

| What "the planning game" can mean | How to tell | What to expect |
|---|---|---|
| The release planning meeting | The talk is about what goes into a release and when | Don Wells's page titled Release Planning says that meeting "was called the planning game"[^wells-release] |
| Release planning and iteration planning | The talk also covers choosing and splitting stories for each iteration | Ron Jeffries's 2011 overview puts both under the heading Planning Game[^jeffries-xp] |

**Our reading:** ask whether the last planning game changed the release plan, the next iteration, or both.

## Words used here

| Word | What it means here |
|---|---|
| Customer | The role that decides which stories matter and what goes into a release.[^wells-release] **Our reading:** it is a seat in the planning, filled by a business representative. |
| Stories | Short items of wanted behavior, written on cards, that the programmers estimate and the customer chooses between.[^wells-release] |
| Iteration | A period of one to three weeks, planned just before it begins.[^wells-iteration][^wells-release] **Our reading:** Scrum calls its version a Sprint. |
| Velocity | The team's measured speed, which tells how many stories fit before a date.[^wells-release] |
| Ideal programming weeks | The unit for estimating a story.[^wells-release] **Our reading:** it assumes uninterrupted work, so it is shorter than calendar time. |

## Where it comes from

A 2002 review describes the planning game as one of the practices of XP, following Kent Beck's article of 1999 and book of 2000, and traces the split between business and technical decisions to ideas of the architect Christopher Alexander.[^abrahamsson-2002]

Wells describes planning either by time or by scope. The team's measured speed, the project velocity, tells how many stories fit before a date, or how long a set of stories will take.[^wells-release]

## What it solves

- **Business and technical decisions taken by the wrong people.** Wells writes that technical people should make the technical decisions and business people the business ones, and that release planning's rules let each side do so while negotiating a schedule all can commit to.[^wells-release]
- **A plan that cannot absorb a new request.** Each iteration is planned in detail only just before it begins,[^wells-release] and the customer chooses its stories then.[^wells-iteration]
- **Not knowing how far the work has got.** Jeffries writes that a story is either completed or it is not, and that the amount of progress is visible every couple of weeks.[^jeffries-xp]

## What it does not solve

- **Precise forecasts.** Jeffries calls first release plans necessarily imprecise, because neither priorities nor estimates are truly solid and the team's speed is unknown until work starts. He adds that even the first plan is accurate enough for decisions.[^jeffries-xp]
- **Misuse of estimates.** In 2019 Jeffries wrote that he may have invented story points, and that using them to predict a finish date is at best a weak idea. Comparing teams on velocity, he wrote, is harmful.[^jeffries-points]
- **Our reading:** it does not tell the customer which story is worth more. A customer who has not watched users will order guesses.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements keep changing | fits | Wells presents XP, which includes the game, as an answer to this.[^wells-when] |
| The customer is hard to reach or has no clear owner | strains | In a study of two XP projects, the most important traits of a customer appeared to be being active and present in the planning game and accepting continuous releases.[^karlstrom-2006] |
| Management expects long-range plans | strains | In the same study, developers felt they had better short-term plans, while management was more concerned with long-range planning and status reports.[^karlstrom-2006] |
| Scope and date both fixed by contract | strains | **Our reading:** the game trades one for the other, so only the order of the work is left to choose. |

## Strengths and weaknesses

- **Strength:** trade-offs become explicit. In a study of projects at two companies, managers complained that when they asked to squeeze in new functionality, developers, being good at what the authors call micro planning, asked what it should replace. The authors write that this schedule control is perceived as one of the reasons for the teams' success.[^karlstrom-2006]
- **Weakness:** it leans on a customer who is there to set priorities. Jeffries has that role sit with the team and work with them daily.[^jeffries-xp]
- **Our reading:** it takes meeting time. Estimating every story of a release costs the programmers hours, and much of that is wasted when the customer drops stories.

A survey that evaluated 45 XP questionnaires, received in the summer of 2001, rated how strongly each of 12 practices was used, from 0 to 9. The planning game averaged 6.03, above only the metaphor and the on-site customer. In the chart of difficult practices it came third, at 31.1 percent, behind those same two. The authors warn that the survey may have reached only supporters of XP.[^rumpe-2002]

## How it goes wrong

- **Estimates edited to please.** When management dislikes a release plan, Wells warns against changing the story estimates and says to negotiate the plan instead.[^wells-release] **Our reading:** the sign is an estimate that shrinks after management sees the plan.
- **Taking on more than can be finished.** Wells says the task estimates must not add up to more than the velocity of the last iteration, and warns against lowering them to make them fit.[^wells-iteration]
- **Pressure for more.** Jeffries writes that increasing pressure to do more almost inevitably ends badly, with teams skimping on code quality and tests, and that estimates are at least implicated in that pressure.[^jeffries-points]

## How to adopt it

1. Name the business representative who plays the customer and sets priorities.[^jeffries-xp]
2. Write the stories on cards, and have the programmers estimate each in ideal programming weeks.[^wells-release]
3. Let the customer decide which stories matter most, and make the first release a usable system that is delivered early.[^wells-release]
4. At the start of each iteration of one to three weeks, have the customer choose stories up to the amount finished last time.[^wells-iteration]
5. Have each programmer estimate the tasks they signed up for, and have the customer put stories off if the total is too high.[^wells-iteration]

**Our reading:** the smallest version that is still the game keeps the split: the customer never sets an estimate, and programmers never reorder the stories alone. The [starter kit](../start/planning-game.md) has the story card and the two plans.

## How it relates

The game is one of the practices of [Extreme Programming](extreme-programming.md), which the 2002 review says are lined up to work with each other.[^abrahamsson-2002] Its items are [user stories](user-stories.md).[^wells-release] [Release planning](release-planning.md) is the part of the game that looks furthest ahead,[^jeffries-xp] and on Wells's page it is the meeting that used to carry the game's name.[^wells-release]

## What changes with AI

The practice gives the programmers the estimating and the customer the choice of scope.[^abrahamsson-2002]

- A 2026 study ran four language models on 16 software projects. With no examples, two of them on average beat deep learning models trained on 80 percent of each project's data, on both correlation measures. The other two did so only on rank correlation. With no examples, the best average rank correlation was about 0.41, and the authors call such correlations moderate.[^shetty-2026]
- The same study found that five examples from the project improved the average result for all four models. It tested estimates of single backlog items outside any planning meeting.[^shetty-2026]
- **Our reading:** let a model propose estimates, and keep the programmers who will do the work as the ones who accept them. When agents write the code, measure the finished stories again, because the old speed no longer describes the team.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^wells-when]: Don Wells (1999). [When should Extreme Programming be Used?](http://www.extremeprogramming.org/when.html). Primary source, accessed 2026-12-27.

[^abrahamsson-2002]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis](https://arxiv.org/abs/1709.08439). Commentary, accessed 2026-12-27.

[^wells-release]: Don Wells (1999). [Release Planning (extremeprogramming.org)](http://www.extremeprogramming.org/rules/planninggame.html). Primary source, accessed 2026-12-26.

[^wells-iteration]: Don Wells (1999). [Iteration Planning (extremeprogramming.org)](http://www.extremeprogramming.org/rules/iterationplanning.html). Primary source, accessed 2026-12-26.

[^jeffries-xp]: Ron Jeffries (2011). [What is Extreme Programming?](https://ronjeffries.com/xprog/what-is-extreme-programming/). Primary source, accessed 2026-12-26.

[^jeffries-points]: Ron Jeffries (2019). [Story Points Revisited](https://ronjeffries.com/articles/019-01ff/story-points/Index.html). Primary source, accessed 2026-12-26.

[^rumpe-2002]: Bernhard Rumpe, Astrid Schröder (2002). [Quantitative Survey on Extreme Programming Projects (XP2002)](https://arxiv.org/abs/1409.6599). Field study or report, accessed 2026-12-26.

[^karlstrom-2006]: Daniel Karlström, Per Runeson (2006). [Integrating Agile Software Development into Stage-Gate Managed Product Development (Empirical Software Engineering 11(2))](https://lup.lub.lu.se/search/files/2751634/4814810.pdf). Field study or report, accessed 2026-12-26.

[^shetty-2026]: Pranam Prakash Shetty, Adarsh Balakrishnan, Mengqiao Xu, Xiaoyin Xi, Zhe Yu (2026). [Story Point Estimation Using Large Language Models](https://arxiv.org/abs/2603.06276). Field study or report, accessed 2026-12-26.
