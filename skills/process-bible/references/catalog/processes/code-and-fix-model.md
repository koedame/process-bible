# Code-and-fix model

`code-and-fix-model` · lifecycle-model · The whole effort

Write some code, then fix its problems, with requirements, design and testing left until later.

* This page as Markdown: https://process-bible.koeda.me/processes/code-and-fix-model.md
* Origin: Barry W. Boehm (described it), 1988
* Starter kit: nothing to start: It is what happens when no process is chosen, so there is nothing to set up.
* With AI (changed): In vibe coding people rely on a model by trial and error without necessarily understanding the code, and most accounts of code quality call the code fast but flawed.[^fawzy-2025]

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

## How to adopt it

**Our reading:** do not adopt it for anything others will maintain. If you use it, decide first that the code will be thrown away, and write the date on which you delete it. Once a second person depends on it, write down what it must do, add tests for that, and then change it.

## How it goes wrong

- **Our reading:** the first failure is that code written to try an idea is shipped as the product. The sign is the first large change, which forces you to rewrite parts you meant to extend.
- **Fixes get tangled.** The startup study says that as a product grows more complex, changes made to fix bugs become tied to other functions and hard to manage, because the product is poorly engineered.[^giardino-2016]
- **Knowledge stays in heads.** One interviewee in that study had to guess what the back end did, because the only documentation was the front-end design.[^giardino-2016]

## Problems it addresses

* `prototype-too-slow`: **Our reading:** It starts with code, so a first version can run before anyone writes a requirements or design document.

## Problems it is named as not solving

* `code-health-declines`: Boehm reports that after a number of fixes the code was so poorly structured that further fixes were very expensive. (the proposer's own material)[^boehm-1988]
* `building-unwanted-things`: Boehm reports that even well-designed software was often such a poor match for users that they rejected it or it was expensively redeveloped. (the proposer's own material)[^boehm-1988]

## The rows the chooser weighs

* Strains `cost-of-late-change=high`: **Our reading:** Fixes come after the code exists, and Boehm reports that code was expensive to fix because testing and modification had been poorly prepared.[^boehm-1988]
* Strains `audit=traceability-required`: **Our reading:** No requirement or design record comes before the code, so there is nothing to trace it to.
* Strains `team-count=several`: **Our reading:** With no design step, teams have no agreed interfaces to build against.

## Relations

* this confused-with [Vibe coding](vibe-coding.md): Both go from a request to running code and then fix it; in this site's view vibe coding is that loop with a model writing the code.
* [Evolutionary prototyping](evolutionary-prototyping.md) confused-with this: Boehm says evolutionary development is generally difficult to distinguish from code-and-fix.
* [Waterfall model](waterfall-model.md) reaction-to this: Boehm traces the stagewise model, which the waterfall model refined, to problems met when code was written first and fixed later.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^boehm-1988]: Barry W. Boehm (1988). [A Spiral Model of Software Development and Enhancement (IEEE Computer, May 1988; read in a course reader that labels it ACM SIGSOFT Software Engineering Notes, August 1986)](https://web.archive.org/web/20160122120226id_/http://csse.usc.edu:80/TECHRPTS/1988/usccse88-500/usccse88-500.pdf). Primary source, accessed 2026-12-27.

[^giardino-2016]: Carmine Giardino, Nicolò Paternoster, Michael Unterkalmsteiner, Tony Gorschek, Pekka Abrahamsson (2016). [Software Development in Startup Companies: The Greenfield Startup Model (authors' arXiv copy of the IEEE Transactions on Software Engineering paper)](https://arxiv.org/abs/2308.09438). Field study or report, accessed 2026-12-27.

[^fawzy-2025]: Ahmed Fawzy, Amjed Tahir, Kelly Blincoe (2025). [Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review](https://arxiv.org/abs/2510.00328). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
