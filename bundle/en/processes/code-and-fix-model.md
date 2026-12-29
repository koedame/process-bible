---
type: Process
title: Code-and-fix model
description: Write some code, then fix its problems, with requirements, design and testing left until later.
x-pb-id: code-and-fix-model
x-pb-kind: lifecycle-model
x-pb-layer: whole-effort
x-pb-origin:
  by: [Barry W. Boehm (described it)]
  year: 1988
  year-of-account: true
  source: boehm-1988
x-pb-relations:
  - to: vibe-coding
    type: confused-with
    note: Both go from a request to running code and then fix it; in this site's view vibe coding is that loop with a model writing the code.
x-pb-solves:
  - problem: prototype-too-slow
    how: It starts with code, so a first version can run before anyone writes a requirements or design document.
    evidence: reading
x-pb-does-not-solve:
  - problem: code-health-declines
    how: Boehm reports that after a number of fixes the code was so poorly structured that further fixes were very expensive.
    evidence: origin
    source: boehm-1988
  - problem: building-unwanted-things
    how: Boehm reports that even well-designed software was often such a poor match for users that they rejected it or it was expensively redeveloped.
    evidence: origin
    source: boehm-1988
x-pb-fit:
  - when: { cost-of-late-change: high }
    effect: strains
    why: Fixes come after the code exists, and Boehm reports that code was expensive to fix because testing and modification had been poorly prepared.
    evidence: reading
    source: boehm-1988
  - when: { audit: traceability-required }
    effect: strains
    why: No requirement or design record comes before the code, so there is nothing to trace it to.
    evidence: reading
  - when: { team-count: several }
    effect: strains
    why: With no design step, teams have no agreed interfaces to build against.
    evidence: reading
x-pb-ai-era:
  status: changed
  summary: In vibe coding people rely on a model by trial and error without necessarily understanding the code, and most accounts of code quality call the code fast but flawed.
  source: fawzy-2025
x-pb-sources:
  - key: boehm-1988
    title: A Spiral Model of Software Development and Enhancement (IEEE Computer, May 1988; read in a course reader that labels it ACM SIGSOFT Software Engineering Notes, August 1986)
    author: [Barry W. Boehm]
    year: 1988
    url: https://web.archive.org/web/20160122120226id_/http://csse.usc.edu:80/TECHRPTS/1988/usccse88-500/usccse88-500.pdf
    kind: primary
    accessed: 2026-12-27
  - key: giardino-2016
    title: "Software Development in Startup Companies: The Greenfield Startup Model (authors' arXiv copy of the IEEE Transactions on Software Engineering paper)"
    author: [Carmine Giardino, Nicolò Paternoster, Michael Unterkalmsteiner, Tony Gorschek, Pekka Abrahamsson]
    year: 2016
    url: https://arxiv.org/abs/2308.09438
    kind: field
    accessed: 2026-12-27
  - key: fawzy-2025
    title: "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review"
    author: [Ahmed Fawzy, Amjed Tahir, Kelly Blincoe]
    year: 2025
    url: https://arxiv.org/abs/2510.00328
    kind: field
    accessed: 2026-12-27
  - key: hora-2026
    title: Do Vibe-Coded Projects Contain Tests? An Empirical Study
    author: [Andre Hora, João Eduardo Montandon, Fabio Petrillo]
    year: 2026
    url: https://arxiv.org/abs/2611.38347
    kind: field
    accessed: 2026-12-27
x-pb-kit: { none: "It is what happens when no process is chosen, so there is nothing to set up." }
x-pb-reviewed: 2026-12-27
---
Code-and-fix is the pattern of writing some code and then fixing the problems in it. Barry Boehm, writing in 1988, calls it the basic model of the earliest days of software development. In it, thinking about requirements, design, test and maintenance comes after the first code.[^boehm-1988]

## At a glance

![Code-and-fix on a time axis: a block of writing code, three short fixes and then two much wider ones, one long arc from the first code to the users' judgement of fit, a dashed arc back to the start for redevelopment, and a cross for outright rejection](code-and-fix-model.svg)

Time runs from left to right. The team writes code, then fixes it. The last two fixes are drawn wider because, after a number of fixes, the structure was so poor that further fixes were very expensive. The long arc runs from the first code, written before requirements are thought about, to the users' judgement of fit. Software that fits poorly is either rejected outright (the cross) or expensively redeveloped (the dashed arc).[^boehm-1988] Boehm does not say when users judge the software, so that position and the widths are schematic.

**Our reading:** the record of use is thin. Boehm describes it as how early development was done and names no proposer.[^boehm-1988] The startup study cited below describes close habits without using the name.[^giardino-2016]

## Where it comes from

Boehm lists the model first in a short history of process models, ahead of the stagewise and waterfall models. He gives it two steps: write some code, then fix the problems in it.[^boehm-1988]

He says its difficulties led to later models. Poorly structured code showed the need for a design phase. Poor fit to users showed the need for a requirements phase before design. Costly fixes showed the need to plan testing and change early. As early as 1956, experience on large systems had led to a stagewise model to address these problems.[^boehm-1988]

## What it solves

- **Our reading:** it gets something running with no preparation. For a script you will run once, a demo, or a question about whether an API behaves as documented, that is the whole job.

## What it does not solve

- **Keeping code changeable.** After a number of fixes the code became so poorly structured that later fixes were very expensive.[^boehm-1988]
- **Building the right thing.** Even well-designed software was often such a poor match for users' needs that they rejected it outright or it was expensively redeveloped.[^boehm-1988]
- **Cheap fixes.** Poor preparation for testing and modification made code expensive to fix.[^boehm-1988]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Code you will delete within days | fits | **Our reading:** the costs Boehm names come from repeated fixes and from users who need something else, and code deleted within days is unlikely to meet either. |
| Late changes are costly, as in safety work or hardware | strains | **Our reading:** fixes come after the code exists. Boehm reports that code was expensive to fix because testing and modification had been poorly prepared.[^boehm-1988] |
| Auditors want traceability | strains | **Our reading:** there is no requirement or design record to trace the code to. |
| Several teams build parts that must fit | strains | **Our reading:** with no design step, they have no agreed interfaces. |

## Strengths and weaknesses

- **Our reading:** it has no setup cost, which counts for code you will throw away. Once someone else depends on the result, they need to know what it must do, and nothing records that.
- Its three primary difficulties, in Boehm's account, are decaying structure, poor fit to users and costly fixes.[^boehm-1988]

**Our reading:** a study of 13 early-stage web startups describes habits close to this one. Its authors do not use the name code-and-fix. They write that early-stage startups apply fast cycles of "build and fix" when necessary to get a first response from the market quickly.[^giardino-2016] The startups moved fast with informal specifications, little documentation and few automated tests. The study says they built up technical debt, and that in startups that survive, initial growth then slows the delivery of new features for a time.[^giardino-2016] It also reports that they chose evolutionary approaches to find a fit with the market under scarce resources.[^giardino-2016]

## How it goes wrong

- **Our reading:** the first failure is that code written to try an idea is shipped as the product. The sign is the first large change, which forces you to rewrite parts you meant to extend.
- **Fixes get tangled.** The startup study says that as a product grows more complex, changes made to fix bugs become tied to other functions and hard to manage, because the product is poorly engineered.[^giardino-2016]
- **Knowledge stays in heads.** One interviewee in that study had to guess what the back end did, because the only documentation was the front-end design.[^giardino-2016]

## How to adopt it

**Our reading:** do not adopt it for anything others will maintain. If you use it, decide first that the code will be thrown away, and write the date on which you delete it. Once a second person depends on it, write down what it must do, add tests for that, and then change it.

## How it relates

Boehm presents the waterfall line of models as an answer to code-and-fix. He also warns that evolutionary development is generally hard to tell apart from it.[^boehm-1988] **Our reading:** [evolutionary prototyping](evolutionary-prototyping.md) differs by design: users judge each version and the team chooses to grow the code.

## What changes with AI

Boehm's article predates language models that write code. The transform model it reviews assumes a way to turn a formal specification into a program automatically. Boehm says this was then possible only for small products in a few limited areas.[^boehm-1988]

- A 2025 review of 101 practitioner sources defines vibe coding as using AI tools by feel and by trying things, not always understanding the code underneath. It finds that most accounts of code quality call the code fast but flawed.[^fawzy-2025]
- In 48 of 132 accounts of quality assurance, people skipped it and accepted generated code without validating it. In 38, they tested or edited it by hand.[^fawzy-2025] These are counts of accounts in blogs, forums and similar sources, and not a count of developers.
- A study of 335 repositories that describe themselves as vibe-coded found tests in 52.8%. A control group had tests in 57.0%, a rate the study calls similar, and popular projects in around 90%. The share rose from 42.9% of the vibe-coded repositories created in 2025 to 57.4% of those created in 2026.[^hora-2026]
- **Our reading:** a model can write the first version, and Boehm's three difficulties still fall on whoever keeps the code. Ask for tests with the first prompt, and read what you merge.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^boehm-1988]: Barry W. Boehm (1988). [A Spiral Model of Software Development and Enhancement (IEEE Computer, May 1988; read in a course reader that labels it ACM SIGSOFT Software Engineering Notes, August 1986)](https://web.archive.org/web/20160122120226id_/http://csse.usc.edu:80/TECHRPTS/1988/usccse88-500/usccse88-500.pdf). Primary source, accessed 2026-12-27.

[^giardino-2016]: Carmine Giardino, Nicolò Paternoster, Michael Unterkalmsteiner, Tony Gorschek, Pekka Abrahamsson (2016). [Software Development in Startup Companies: The Greenfield Startup Model (authors' arXiv copy of the IEEE Transactions on Software Engineering paper)](https://arxiv.org/abs/2308.09438). Field study or report, accessed 2026-12-27.

[^fawzy-2025]: Ahmed Fawzy, Amjed Tahir, Kelly Blincoe (2025). [Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review](https://arxiv.org/abs/2510.00328). Field study or report, accessed 2026-12-27.

[^hora-2026]: Andre Hora, João Eduardo Montandon, Fabio Petrillo (2026). [Do Vibe-Coded Projects Contain Tests? An Empirical Study](https://arxiv.org/abs/2611.38347). Field study or report, accessed 2026-12-27.
