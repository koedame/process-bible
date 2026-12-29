# Timeboxing

`timeboxing` · practice · How a team runs · also called Timebox

Fix how long the work may take, stop when the time is up and review what was achieved.

* This page as Markdown: https://process-bible.koeda.me/processes/timeboxing.md
* Origin: Scott Schultz, 1988
* Starter kit: [Start timeboxing](../kits/timeboxing.md)
* With AI (no-change-reported): The material read for this page does not discuss timeboxes and AI agents.

## Words used here

| Word | What it means here |
|---|---|
| Iterations | Repeated passes of work. DSDM treats them as timeboxes.[^review-2002] |
| Scope | What gets delivered. In a DSDM account it varies while the dates stay fixed.[^caine-2011] |
| MoSCoW | A ranking of work into Must, Should, Could and Won't.[^caine-2011] |
| Sprint Goal | The single objective of a Scrum Sprint.[^guide] |

## What it solves

- **Work that runs on.** The glossary's critical rule is that work should stop when the box ends. A review of progress follows: was the goal met, or partly met where it held several tasks?[^glossary]
- **Meetings without an end.** Scrum caps Sprint Planning at eight hours, the Sprint Review at four and the Sprint Retrospective at three, for a one-month Sprint.[^guide]
- **Dates that move.** A 2011 account of one company says its DSDM timeboxes were set to three weeks and the dates never changed.[^caine-2011]

## What it does not solve

- **Our reading:** it does not make the work fit. If the goal is too large, the box only shows it earlier.
- **Our reading:** deciding what gets cut needs an order of importance agreed before the box begins.
- **Our reading:** a team can still count unfinished work as done.

## When it fits, when it strains

- **Our reading:** it fits when priorities change, because every end is a chance to choose again.
- **Our reading:** it fits releases that leave on known dates.
- **Our reading:** it strains in support work, where an urgent request cannot wait until the box ends.

## Strengths and weaknesses

- **Our reading:** the same idea suits many scales. The glossary gives seven-minute speed dating and 25-minute Pomodoro work as examples, and says scales from one day to several months have been used.[^glossary]
- A 2015 study interviewed one person from each of ten German companies that used Scrum. All reported fixed-length Sprints, with rare exceptions. It does not show that a time box does better than working without one.[^diebold-2015]
- **Our reading:** a hard stop can interrupt a task that was nearly done.

## How to adopt it

1. **Our reading:** pick a length short enough that you can tell early whether you are on track.
2. Say what the box is for when it starts, as Scrum does with a Sprint Goal.[^guide]
3. Rank the work so the most important parts come first. DSDM uses MoSCoW: Must, Should, Could and Won't.[^caine-2011]
4. Stop at the end and look at what was achieved.[^glossary]
5. **Our reading:** keep the length the same for a while before changing it.

## How it goes wrong

- **Defects lose to new features.** A 2011 account says building only new functions in each timebox may not suit a software vendor: bugs stay unfixed unless escalated, and the whole product suite never gets tested as one unit. The company planned a quality timebox at the start of a release and a regression timebox at its end.[^caine-2011]
- **Our reading:** the team extends the box "just this once" and puts off the review.
- **Our reading:** teams stretch estimates to fill it, or cut testing to make the end look met.

## Problems it addresses

* `work-never-ends`: **Our reading:** Work stops at the agreed time whether or not the goal is met, and the result is then reviewed.
* `dates-slip`: In one company's account of DSDM Atern, the dates stayed fixed while the scope varied, ranked with MoSCoW. (a study or report)[^caine-2011]

## Problems it is named as not solving

* `unfinished-counted-done`: **Our reading:** A box that ends on time can end with half-finished work unless done is defined.
* `scope-priority-fights`: **Our reading:** A fixed end forces something to be cut but does not say who decides what.

## The rows the chooser weighs

* Fits `requirements=evolving`: **Our reading:** A regular end point gives a place to change direction.
* Fits `release-cadence=periodic`: **Our reading:** A release can be built from boxes that end on known dates.
* Strains `work-type=maintenance-operations`: **Our reading:** Urgent requests arrive in the middle of a box and do not wait for the next one.

## Relations

* this used-with [Sprint](sprint.md): A Sprint is a period of fixed length, and each Scrum event inside it has a maximum time.
* [Dynamic Systems Development Method](dynamic-systems-development-method.md) used-with this: Its iterations are timeboxes, and each one has to end within its box.
* [Iterative and incremental development](iterative-and-incremental-development.md) used-with this: Larman and Basili report that the methods varied in time boxing, and that methods of the 1990s shared a growing trend to time-boxed iterations of one to six weeks.
* [Rapid Application Development](rapid-application-development.md) used-with this: An Agile Alliance glossary entry says Martin's 1991 book describes timeboxing at length in one chapter.
* [Shape Up](shape-up.md) implements this: Each bet is a fixed time box, and the scope inside it stays variable.
* [Spike](spike.md) used-with this: A short time limit keeps a spike small.
* [Sprint](sprint.md) implements this: A Sprint has a fixed length, and unfinished work does not move its end.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^glossary]: Agile Alliance (n.d.). [Agile Alliance Glossary: Timebox](https://agilealliance.org/glossary/timebox/). Commentary, accessed 2026-12-26.

[^guide]: Ken Schwaber, Jeff Sutherland (2020). [The Scrum Guide (November 2020)](https://scrumguides.org/scrum-guide.html). Primary source, accessed 2026-12-26.

[^review-2002]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)](https://arxiv.org/abs/1709.08439). Commentary, accessed 2026-12-26.

[^caine-2011]: Matthew Caine (2011). [DSDM Atern Enables More than Just Agility](https://www.agilealliance.org/wp-content/uploads/2016/01/DSDM-Enables-More-than-Just-Agility-Final-EN-2-For-Viewing.pdf). Field study or report, accessed 2026-12-26.

[^diebold-2015]: Philipp Diebold, Jan-Peter Ostberg, Stefan Wagner, Ulrich Zendler (2015). [What Do Practitioners Vary in Using Scrum?](https://arxiv.org/abs/1703.10361). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
