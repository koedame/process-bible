---
type: Process
title: Extreme Programming
description: A way for a team to build software in short cycles, with programming practices such as tests, pairing and continuous integration at its center.
x-pb-id: extreme-programming
x-pb-kind: framework
x-pb-layer: team-cadence
x-pb-aliases: [XP]
x-pb-origin:
  by: [Kent Beck]
  year: 1999
  source: abrahamsson-2002
x-pb-relations:
  - to: waterfall-model
    type: reaction-to
    note: A 2002 review writes that XP evolved from the problems caused by the long development cycles of traditional development models.
  - to: scrum
    type: alternative-to
    note: Fowler contrasts XP, which joins technical and management practices, with Scrum, which intentionally includes only management ones.
x-pb-solves:
  - problem: plan-cannot-change
    how: The customer chooses the features for one iteration at a time, and the release plan is revised regularly.
    evidence: origin
    source: jeffries-xp
  - problem: late-integration
    how: Code is integrated every few hours, and never held back for more than a day.
    evidence: origin
    source: wells-integrate
  - problem: regressions
    how: All code has unit tests, and it must pass them all before it is released.
    evidence: origin
    source: wells-unit
  - problem: code-health-declines
    how: Design is kept simple and refactored throughout, and two people write all production code.
    evidence: origin
    source: jeffries-xp
  - problem: knowledge-silos
    how: Pairs switch and spread what each knows, and anyone may improve any code.
    evidence: origin
    source: jeffries-xp
  - problem: pace-unsustainable
    how: The team sets a pace it can sustain, and changes scope or timing instead of adding overtime.
    evidence: origin
    source: wells-pace
  - problem: releases-rare
    how: Tested software is released at the end of every iteration, and to users often.
    evidence: origin
    source: jeffries-xp
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: It puts a customer in the team to say what is wanted, and names no method for studying the people who will use the software.
    evidence: reading
  - problem: compliance-evidence
    how: Its practices keep tests and code, and name no record of who approved a change or why.
    evidence: reading
  - problem: cross-team-dependencies
    how: Its practices are written for one team.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: Wells presents it as an answer to requirements that keep changing.
    evidence: origin
    source: wells-when
  - when: { team-count: many }
    effect: strains
    why: Wells wrote in 1999 that XP cannot be used on a project with a huge staff.
    evidence: origin
    source: wells-when
  - when: { customer-access: milestones-only }
    effect: strains
    why: In a survey of 45 XP projects, a frequently absent customer was seen as a high project risk.
    evidence: field
    source: rumpe-2001
  - when: { cost-of-late-change: high }
    effect: strains
    why: XP relies on changes staying cheap to make late.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: The summary of a 2025 essay by Beck describes enforcing test-driven development on an AI coding assistant.
  source: beck-2025
x-pb-sources:
  - key: jeffries-xp
    title: What is Extreme Programming?
    author: [Ron Jeffries]
    year: 2011
    url: https://ronjeffries.com/xprog/what-is-extreme-programming/
    kind: primary
    accessed: 2026-12-27
  - key: wells-integrate
    title: Integrate Often (extremeprogramming.org)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/integrateoften.html
    kind: primary
    accessed: 2026-12-27
  - key: wells-unit
    title: Unit Tests (extremeprogramming.org)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/unittests.html
    kind: primary
    accessed: 2026-12-27
  - key: wells-refactor
    title: Refactor Mercilessly (extremeprogramming.org)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/refactor.html
    kind: primary
    accessed: 2026-12-27
  - key: wells-collective
    title: Collective Ownership (extremeprogramming.org)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/collective.html
    kind: primary
    accessed: 2026-12-27
  - key: wells-pace
    title: Sustainable Pace (extremeprogramming.org)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/overtime.html
    kind: primary
    accessed: 2026-12-27
  - key: wells-customer
    title: The Customer is Always Available (extremeprogramming.org)
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/rules/customer.html
    kind: primary
    accessed: 2026-12-27
  - key: wells-when
    title: When should Extreme Programming be Used?
    author: [Don Wells]
    year: 1999
    url: http://www.extremeprogramming.org/when.html
    kind: primary
    accessed: 2026-12-26
  - key: fowler-2013
    title: Extreme Programming
    author: [Martin Fowler]
    year: 2013
    url: https://martinfowler.com/bliki/ExtremeProgramming.html
    kind: commentary
    accessed: 2026-12-26
  - key: fowler-c3
    title: C3
    author: [Martin Fowler]
    year: 2004
    url: https://martinfowler.com/bliki/C3.html
    kind: field
    accessed: 2026-12-26
  - key: rumpe-2001
    title: Quantitative Survey on Extreme Programming Projects (XP2002)
    author: [Bernhard Rumpe, Astrid Schröder]
    year: 2002
    url: https://arxiv.org/abs/1409.6599
    kind: field
    accessed: 2026-12-26
  - key: abrahamsson-2002
    title: "Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)"
    author: [Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta]
    year: 2002
    url: https://arxiv.org/abs/1709.08439
    kind: commentary
    accessed: 2026-12-26
  - key: beck-2025
    title: "Augmented Coding: Beyond the Vibes (summary)"
    author: [Kent Beck]
    year: 2025
    url: https://kentbeck.com/summaries/augmented-coding-beyond-the-vibes/
    kind: field
    accessed: 2026-12-26
  - key: bockeler-2023
    title: Coding assistants do not replace pair programming
    author: [Birgitta Böckeler]
    year: 2023
    url: https://martinfowler.com/articles/exploring-gen-ai/05-not-your-pair-programmer.html
    kind: commentary
    accessed: 2026-12-26
x-pb-kit: extreme-programming
x-pb-reviewed: 2026-12-27
---
Extreme Programming (XP) is a way for one team to build software in short cycles, with the programming itself at the center. Ron Jeffries calls it a discipline of software development that works by bringing the whole team together around simple practices, with enough feedback for the team to see where it is and to tune the practices to its own situation.[^jeffries-xp]

## At a glance

![Extreme Programming on a time axis: tiny arcs for unit tests and wider arcs for integration hang below the line, arcs for each iteration rise above it, and one arc for the release spans them all](extreme-programming.svg)

Time runs from left to right toward one release. Each arc starts where a piece of work begins and ends where something checks it. Below the line the code is checked: unit tests in very short cycles, then integration of the whole system within hours. Above the line each iteration is checked against the customer's tests.[^jeffries-xp][^wells-integrate] A 2002 review puts small releases at least once in every two to three months at first, and then daily to monthly.[^abrahamsson-2002] **Our reading:** the release is then judged by real use. The lengths are not to scale. Some early teams adopted only part of XP.[^abrahamsson-2002] **Our reading:** that is one reason its practices are also met on their own.

## Words used here

| Word | What it means here |
|---|---|
| Customer | The person in the team who says what is wanted and sets priorities, preferably a real user who knows the domain.[^jeffries-xp] **Our reading:** it need not be whoever pays. |
| Stories | **Our reading:** short descriptions of features the customer wants, which the team estimates and builds. |
| Iteration | A short cycle for which the customer chooses features, two weeks in Jeffries's account.[^jeffries-xp] **Our reading:** Scrum calls its version a Sprint. |
| Velocity | **Our reading:** the amount of work a team finishes in an iteration, used for planning. It describes one team and does not compare teams. |
| Refactor | To remove redundancy and unused functionality and to renew outdated designs, throughout the project, keeping the design simple.[^wells-refactor] **Our reading:** it is not a separate rewrite project. |
| Integrate | To combine each developer's changes with the rest of the system, every few hours where possible.[^wells-integrate] **Our reading:** it does not mean connecting to outside systems. |

## Where it comes from

Fowler writes that XP was developed primarily by Kent Beck, and grew out of his Smalltalk consulting in the late 1980s and early 1990s. The full set of practices was first used together on C3, a Chrysler payroll project on which Fowler also worked.[^fowler-2013]

A 2002 review says XP is a collection of ideas and practices drawn from methods that already existed. The single practices are not new, it says, but XP lines them up to work with each other. Following Beck's article of 1999 and book of 2000, the review lists the planning game, small releases, metaphor, simple design, testing, refactoring, pair programming, collective ownership, continuous integration, a 40-hour week, an on-site customer, coding standards, an open workspace and "just rules".[^abrahamsson-2002]

A survey from 2001 assessed twelve XP elements, coding standards among them.[^rumpe-2001]

Fowler warns that many early practitioners learned XP from the first edition of Beck's book, and that there are quite a few differences from the later one.[^fowler-2013]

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

## How it goes wrong

- **The wrong person as customer.** Wells warns that the customer's department is liable to try passing off a trainee as an expert, and says the team needs the expert.[^wells-customer]
- **Velocity pushed up.** Wells writes that demanding one team match another team's velocity will lower it in the long term.[^wells-pace]
- **Hard practices get dropped.** In the 2001 survey, metaphor and the on-site customer were rated hardest, and 40 percent of the projects did not use metaphor at all.[^rumpe-2001]

## How to adopt it

1. Bring a customer into the team who sets priorities, preferably a real user who knows the domain.[^jeffries-xp]
2. Plan one iteration at a time with that person.[^jeffries-xp]
3. Write unit tests before the code, and integrate at least daily.[^wells-unit][^wells-integrate]
4. Pair on production code, and give people a few weeks before judging it.[^jeffries-xp]

**Our reading:** a team that cannot take all of this on at once can start with the practice that answers its worst problem.

## How it relates

The 2002 review counts the spiral model, which it calls the initial response to the waterfall model, among the influences on XP, and traces XP's rapid evolution to ideas behind [Scrum](scrum.md).[^abrahamsson-2002] Fowler writes that XP popularized many practices, including continuous integration, refactoring, test-driven development and agile planning.[^fowler-2013]

## What changes with AI

- The summary of a 2025 essay by Beck describes "augmented coding", in which engineers direct AI to write quality, tested code. Building a library this way, Beck enforced test-driven development and refused shortcuts such as disabled tests.[^beck-2025]
- Böckeler argues that coding assistants cover only a small part of what pair programming does, because pairing improves the whole team, for example by spreading knowledge and collective code ownership.[^bockeler-2023]
- **Our reading:** neither the summary nor Böckeler's article reports a measured comparison. They suggest that tests written first gain weight when an agent writes much of the code, and that the question of who has read it remains.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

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

[^bockeler-2023]: Birgitta Böckeler (2023). [Coding assistants do not replace pair programming](https://martinfowler.com/articles/exploring-gen-ai/05-not-your-pair-programmer.html). Commentary, accessed 2026-12-26.
