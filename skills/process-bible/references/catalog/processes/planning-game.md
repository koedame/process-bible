# Planning Game

`planning-game` · practice · How a team runs

Extreme Programming's way of planning, in which the customer chooses scope and dates from estimates that programmers give.

* This page as Markdown: https://process-bible.koeda.me/processes/planning-game.md
* Origin: Kent Beck, 1999
* Starter kit: [Start the Planning Game](../kits/planning-game.md)
* With AI (re-evaluated): A 2026 study tests language models on estimating story points for backlog items.[^shetty-2026]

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

## How to adopt it

1. Name the business representative who plays the customer and sets priorities.[^jeffries-xp]
2. Write the stories on cards, and have the programmers estimate each in ideal programming weeks.[^wells-release]
3. Let the customer decide which stories matter most, and make the first release a usable system that is delivered early.[^wells-release]
4. At the start of each iteration of one to three weeks, have the customer choose stories up to the amount finished last time.[^wells-iteration]
5. Have each programmer estimate the tasks they signed up for, and have the customer put stories off if the total is too high.[^wells-iteration]

**Our reading:** the smallest version that is still the game keeps the split: the customer never sets an estimate, and programmers never reorder the stories alone. The [starter kit](../kits/planning-game.md) has the story card and the two plans.

## How it goes wrong

- **Estimates edited to please.** When management dislikes a release plan, Wells warns against changing the story estimates and says to negotiate the plan instead.[^wells-release] **Our reading:** the sign is an estimate that shrinks after management sees the plan.
- **Taking on more than can be finished.** Wells says the task estimates must not add up to more than the velocity of the last iteration, and warns against lowering them to make them fit.[^wells-iteration]
- **Pressure for more.** Jeffries writes that increasing pressure to do more almost inevitably ends badly, with teams skimping on code quality and tests, and that estimates are at least implicated in that pressure.[^jeffries-points]

## Problems it addresses

* `scope-priority-fights`: The customer decides what matters most, and programmers supply the estimates the decision rests on. (the proposer's own material)[^wells-release]
* `plan-cannot-change`: The customer chooses again for every iteration, and the release plan is revised regularly. (the proposer's own material)[^jeffries-xp]

## Problems it is named as not solving

* `estimates-unreliable`: Ron Jeffries wrote in 2019 that, as he recalls, XP's story estimates came to be called points, that he thinks points are frequently misused, and that not using story estimates at all can avoid many pitfalls. (the proposer's own material)[^jeffries-points]
* `user-needs-unknown`: **Our reading:** It orders the stories the customer brings and gives no method for studying the people who will use the software.

## The rows the chooser weighs

* Fits `requirements=evolving`: Wells presents XP, which includes this practice, as an answer to requirements that keep changing. (the proposer's own material)[^wells-when]
* Strains `customer-access=milestones-only`: In a study of two XP projects, a suitable customer appeared to be above all one who was active and present in the planning game and accepted continuous releases. (a study or report)[^karlstrom-2006]
* Strains `work-type=fixed-scope-contract`: **Our reading:** The game trades scope against date, and a contract that fixes both leaves the customer only the order of the work to choose.

## Relations

* this part-of [Extreme Programming](extreme-programming.md): Jeffries lists the planning game among the core practices of XP.
* this confused-with [Release Planning](release-planning.md): Don Wells writes that the release planning meeting was called the planning game.
* this used-with [User Stories](user-stories.md): Stories are the items the customer chooses between in the game.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^wells-when]: Don Wells (1999). [When should Extreme Programming be Used?](http://www.extremeprogramming.org/when.html). Primary source, accessed 2026-12-27.

[^wells-release]: Don Wells (1999). [Release Planning (extremeprogramming.org)](http://www.extremeprogramming.org/rules/planninggame.html). Primary source, accessed 2026-12-26.

[^wells-iteration]: Don Wells (1999). [Iteration Planning (extremeprogramming.org)](http://www.extremeprogramming.org/rules/iterationplanning.html). Primary source, accessed 2026-12-26.

[^jeffries-xp]: Ron Jeffries (2011). [What is Extreme Programming?](https://ronjeffries.com/xprog/what-is-extreme-programming/). Primary source, accessed 2026-12-26.

[^jeffries-points]: Ron Jeffries (2019). [Story Points Revisited](https://ronjeffries.com/articles/019-01ff/story-points/Index.html). Primary source, accessed 2026-12-26.

[^rumpe-2002]: Bernhard Rumpe, Astrid Schröder (2002). [Quantitative Survey on Extreme Programming Projects (XP2002)](https://arxiv.org/abs/1409.6599). Field study or report, accessed 2026-12-26.

[^karlstrom-2006]: Daniel Karlström, Per Runeson (2006). [Integrating Agile Software Development into Stage-Gate Managed Product Development (Empirical Software Engineering 11(2))](https://lup.lub.lu.se/search/files/2751634/4814810.pdf). Field study or report, accessed 2026-12-26.

[^shetty-2026]: Pranam Prakash Shetty, Adarsh Balakrishnan, Mengqiao Xu, Xiaoyin Xi, Zhe Yu (2026). [Story Point Estimation Using Large Language Models](https://arxiv.org/abs/2603.06276). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
