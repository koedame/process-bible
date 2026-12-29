# Extreme Programming

`extreme-programming` · framework · How a team runs · also called XP

A way for a team to build software in short cycles, with programming practices such as tests, pairing and continuous integration at its center.

* This page as Markdown: https://process-bible.koeda.me/processes/extreme-programming.md
* Origin: Kent Beck, 1999
* Starter kit: [Start Extreme Programming](../kits/extreme-programming.md)
* With AI (re-evaluated): The summary of a 2025 essay by Beck describes enforcing test-driven development on an AI coding assistant.[^beck-2025]

## Words used here

| Word | What it means here |
|---|---|
| Customer | The person in the team who says what is wanted and sets priorities, preferably a real user who knows the domain.[^jeffries-xp] **Our reading:** it need not be whoever pays. |
| Stories | **Our reading:** short descriptions of features the customer wants, which the team estimates and builds. |
| Iteration | A short cycle for which the customer chooses features, two weeks in Jeffries's account.[^jeffries-xp] **Our reading:** Scrum calls its version a Sprint. |
| Velocity | **Our reading:** the amount of work a team finishes in an iteration, used for planning. It describes one team and does not compare teams. |
| Refactor | To remove redundancy and unused functionality and to renew outdated designs, throughout the project, keeping the design simple.[^wells-refactor] **Our reading:** it is not a separate rewrite project. |
| Integrate | To combine each developer's changes with the rest of the system, every few hours where possible.[^wells-integrate] **Our reading:** it does not mean connecting to outside systems. |

## What it solves

- **A plan that cannot take in change.** At iteration planning the customer presents the features wanted for the next two weeks, and XP teams revise the release plan regularly.[^jeffries-xp]
- **Integration left to the end.** Wells asks developers to integrate every few hours where possible, and never to hold changes for more than a day, so that integrating does not take weeks at the project's end.[^wells-integrate]
- **Old behavior breaking.** All code has unit tests, written before the code, and must pass them all before it is released.[^wells-unit]
- **Code that hardens.** Wells says to refactor throughout the project and to express everything once and only once.[^wells-refactor]
- **Knowledge held by one person.** Jeffries writes that pairing spreads knowledge through the team as pairs switch.[^jeffries-xp] Any developer may change any line of code, so no one person becomes a bottleneck.[^wells-collective]
- **Overwork.** Wells writes that a tired team gets less done, not more, and says to change scope or timing at release planning instead of working overtime.[^wells-pace]

## What it does not solve

- **Our reading:** finding out what users need. XP puts a customer in the team to say what is wanted, and names no method for studying users. If that person guesses, the stories carry the guess.
- **Our reading:** it keeps tests and code, and names no record of who approved a change or why. A team under audit has to add one.
- **Our reading:** its practices are written for one team. They say little about how several teams order work that depends on each other.
- **Success.** Fowler writes that the cancellation of C3 itself proves XP is no guarantee of it.[^fowler-c3]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements keep changing | fits | Wells presents XP as an answer to requirements that keep changing.[^wells-when] |
| A very large staff | strains | Wells wrote in 1999 that XP cannot be used on a project with a huge staff.[^wells-when] |
| The customer is often absent | strains | In a survey of 45 XP projects, a frequently absent customer was seen as a high project risk.[^rumpe-2001] |
| Late changes stay costly | strains | **Our reading:** hardware, or a slow build and test cycle, removes the cheap change that XP counts on. |

Sizes differ by author and date. Wells gave two to twelve programmers in 1999, noting that projects of thirty had reported success.[^wells-when] A 2002 review reports that Beck's book of 2000 suggested three to at most twenty project members.[^abrahamsson-2002]

## Strengths and weaknesses

- **Strength:** it covers technical work as well as management. Fowler likes that combination, and contrasts it with Scrum, which intentionally includes only management practices.[^fowler-2013]
- **Weakness:** it leans on the customer. Wells writes that a project of any significant size needs a full-time commitment from the customer.[^wells-customer]
- **Our reading:** it asks a lot of each day: pairing, tests first and a customer close by. A team that cannot give these gets a smaller XP.

In the 2001 survey of 45 projects, nearly all respondents rated their project a success, though about half were still running, and 93.3 percent of respondents would use XP again. The authors caution that the survey may have reached only XP supporters, that early adopters tend to be keener, and that they had no access to customers.[^rumpe-2001]

## How to adopt it

1. Bring a customer into the team who sets priorities, preferably a real user who knows the domain.[^jeffries-xp]
2. Plan one iteration at a time with that person.[^jeffries-xp]
3. Write unit tests before the code, and integrate at least daily.[^wells-unit][^wells-integrate]
4. Pair on production code, and give people a few weeks before judging it.[^jeffries-xp]

**Our reading:** a team that cannot take all of this on at once can start with the practice that answers its worst problem.

## How it goes wrong

- **The wrong person as customer.** Wells warns that the customer's department is liable to try passing off a trainee as an expert, and says the team needs the expert.[^wells-customer]
- **Velocity pushed up.** Wells writes that demanding one team match another team's velocity will lower it in the long term.[^wells-pace]
- **Hard practices get dropped.** In the 2001 survey, metaphor and the on-site customer were rated hardest, and 40 percent of the projects did not use metaphor at all.[^rumpe-2001]

## Problems it addresses

* `plan-cannot-change`: The customer chooses the features for one iteration at a time, and the release plan is revised regularly. (the proposer's own material)[^jeffries-xp]
* `late-integration`: Code is integrated every few hours, and never held back for more than a day. (the proposer's own material)[^wells-integrate]
* `regressions`: All code has unit tests, and it must pass them all before it is released. (the proposer's own material)[^wells-unit]
* `code-health-declines`: Design is kept simple and refactored throughout, and two people write all production code. (the proposer's own material)[^jeffries-xp]
* `knowledge-silos`: Pairs switch and spread what each knows, and anyone may improve any code. (the proposer's own material)[^jeffries-xp]
* `pace-unsustainable`: The team sets a pace it can sustain, and changes scope or timing instead of adding overtime. (the proposer's own material)[^wells-pace]
* `releases-rare`: Tested software is released at the end of every iteration, and to users often. (the proposer's own material)[^jeffries-xp]

## Problems it is named as not solving

* `user-needs-unknown`: **Our reading:** It puts a customer in the team to say what is wanted, and names no method for studying the people who will use the software.
* `compliance-evidence`: **Our reading:** Its practices keep tests and code, and name no record of who approved a change or why.
* `cross-team-dependencies`: **Our reading:** Its practices are written for one team.

## The rows the chooser weighs

* Fits `requirements=evolving`: Wells presents it as an answer to requirements that keep changing. (the proposer's own material)[^wells-when]
* Strains `team-count=many`: Wells wrote in 1999 that XP cannot be used on a project with a huge staff. (the proposer's own material)[^wells-when]
* Strains `customer-access=milestones-only`: In a survey of 45 XP projects, a frequently absent customer was seen as a high project risk. (a study or report)[^rumpe-2001]
* Strains `cost-of-late-change=high`: **Our reading:** XP relies on changes staying cheap to make late.

## Relations

* this reaction-to [Waterfall model](waterfall-model.md): A 2002 review writes that XP evolved from the problems caused by the long development cycles of traditional development models.
* this alternative-to [Scrum](scrum.md): Fowler contrasts XP, which joins technical and management practices, with Scrum, which intentionally includes only management ones.
* [Acceptance Test-Driven Development](acceptance-test-driven-development.md) used-with this: Extreme Programming creates acceptance tests from user stories and does not count a story complete until they pass.
* [Adaptive Software Development](adaptive-software-development.md) used-with this: Highsmith said in an interview that ASD may offer one path for scaling Extreme Programming.
* [Contextual Design](contextual-design.md) used-with this: InContext says its Rapid Contextual Design handbook addresses how to fit the method into processes such as XP.
* [Continuous Integration](continuous-integration.md) part-of this: A 2002 review lists it among the practices of Extreme Programming, following Kent Beck.
* [Crystal](crystal.md) used-with this: A 2002 review says Crystal allows practices from Extreme Programming to replace some of its own.
* [Feature-Driven Development](feature-driven-development.md) alternative-to this: FDD gives each class an owner, where Extreme Programming lets any developer change any code.
* [Lean Software Development](lean-software-development.md) used-with this: A 2001 essay says Extreme Programming, among others, had in effect applied lean manufacturing's rules to software.
* [Lean Startup](lean-startup.md) derived-from this: Ries's 2008 post calls a book on Extreme Programming his first introduction to this kind of thinking.
* [Manifesto for Agile Software Development](manifesto-for-agile-software-development.md) derived-from this: Its history names representatives of Extreme Programming among those at the meeting that produced it.
* [Pair Programming](pair-programming.md) part-of this: Don Wells's rules of Extreme Programming require all production code to be written in pairs.
* [Planning Game](planning-game.md) part-of this: Jeffries lists the planning game among the core practices of XP.
* [Rational Unified Process (RUP)](rational-unified-process.md) alternative-to this: A 2002 review says RUP is not generally considered particularly agile but can be adjusted that way, and describes dX, a minimal version of RUP that mimics XP's principles.
* [Release Planning](release-planning.md) part-of this: It is the XP meeting that creates the plan for the overall project.
* [Spike](spike.md) part-of this: It is one of the practices XP teams use while planning and building.
* [Test-Driven Development](test-driven-development.md) part-of this: Fowler writes that Kent Beck developed it as part of Extreme Programming.
* [User Stories](user-stories.md) part-of this: The practice comes from Extreme Programming.

## Comparisons, combinations and tools

* Combination: [Scrum with Extreme Programming](../combine/scrum-with-extreme-programming.md)

## Sources

[^jeffries-xp]: Ron Jeffries (2011). [What is Extreme Programming?](https://ronjeffries.com/xprog/what-is-extreme-programming/). Primary source, accessed 2026-12-27.

[^wells-integrate]: Don Wells (1999). [Integrate Often (extremeprogramming.org)](http://www.extremeprogramming.org/rules/integrateoften.html). Primary source, accessed 2026-12-27.

[^wells-unit]: Don Wells (1999). [Unit Tests (extremeprogramming.org)](http://www.extremeprogramming.org/rules/unittests.html). Primary source, accessed 2026-12-27.

[^wells-refactor]: Don Wells (1999). [Refactor Mercilessly (extremeprogramming.org)](http://www.extremeprogramming.org/rules/refactor.html). Primary source, accessed 2026-12-27.

[^wells-collective]: Don Wells (1999). [Collective Ownership (extremeprogramming.org)](http://www.extremeprogramming.org/rules/collective.html). Primary source, accessed 2026-12-27.

[^wells-pace]: Don Wells (1999). [Sustainable Pace (extremeprogramming.org)](http://www.extremeprogramming.org/rules/overtime.html). Primary source, accessed 2026-12-27.

[^wells-customer]: Don Wells (1999). [The Customer is Always Available (extremeprogramming.org)](http://www.extremeprogramming.org/rules/customer.html). Primary source, accessed 2026-12-27.

[^wells-when]: Don Wells (1999). [When should Extreme Programming be Used?](http://www.extremeprogramming.org/when.html). Primary source, accessed 2026-12-26.

[^fowler-2013]: Martin Fowler (2013). [Extreme Programming](https://martinfowler.com/bliki/ExtremeProgramming.html). Commentary, accessed 2026-12-26.

[^fowler-c3]: Martin Fowler (2004). [C3](https://martinfowler.com/bliki/C3.html). Field study or report, accessed 2026-12-26.

[^rumpe-2001]: Bernhard Rumpe, Astrid Schröder (2002). [Quantitative Survey on Extreme Programming Projects (XP2002)](https://arxiv.org/abs/1409.6599). Field study or report, accessed 2026-12-26.

[^abrahamsson-2002]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)](https://arxiv.org/abs/1709.08439). Commentary, accessed 2026-12-26.

[^beck-2025]: Kent Beck (2025). [Augmented Coding: Beyond the Vibes (summary)](https://kentbeck.com/summaries/augmented-coding-beyond-the-vibes/). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
