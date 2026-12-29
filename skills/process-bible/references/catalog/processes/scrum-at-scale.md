# Scrum@Scale

`scrum-at-scale` · framework · Many teams together

Jeff Sutherland's framework that scales Scrum as a network of Scrum Teams with two linked leadership cycles.

* This page as Markdown: https://process-bible.koeda.me/processes/scrum-at-scale.md
* Origin: Jeff Sutherland, 2014
* Starter kit: [Start Scrum@Scale](../kits/scrum-at-scale.md)
* With AI (no-change-reported): The sources read for this page do not discuss AI.[^guide]

## Words used here

| Word | What it means here |
|---|---|
| Scrum of Scrums | A larger team made of several Scrum Teams, which operates as if it were one.[^guide] **Our reading:** elsewhere the name often means only a meeting of representatives. |
| Impediment | Something that blocks a team from meeting its commitment.[^guide] |
| Reference model | A small first set of teams that does Scrum well, which the organization copies as it scales.[^guide] |
| Executive Action Team | The leadership group that removes impediments the Scrum of Scrums cannot.[^guide] |
| Executive MetaScrum | The leadership forum that sets what is produced and in what priority.[^guide] |

## What it solves

- **Dependencies between teams.** A Scrum of Scrums, ideally of four or five teams, holds a scaled Daily Scrum of at most fifteen minutes with a representative from each team.[^guide]
- **Impediments nobody can remove.** What the group cannot solve goes to the Executive Action Team, which keeps a backlog and works as a Scrum Team.[^guide]
- **No single view of priority.** A Product Owner team with a Chief Product Owner and an Executive MetaScrum, held at least once per Sprint, set direction.[^guide]

## What it does not solve

- **A weak Scrum underneath.** The guide says that an organization that cannot do Scrum cannot scale it, and that flaws in a Scrum are magnified.[^guide]
- **Our reading:** it does not say how to write code that several teams can change safely.
- **Our reading:** it asks for product feedback and gives no method for learning what users need.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Many teams across an organization | fits | Scrum of Scrums groups can be nested as teams grow.[^guide] |
| One team | strains | **Our reading:** there is no coordination layer to build yet. |
| Executives who stay outside | strains | The guide wants an Executive Action Team of people able to remove impediments.[^guide] **Our reading:** if executives stay outside, nobody can act. |
| Teams new to Scrum | strains | The guide asks to start with a small reference model before scaling.[^guide] |

## Strengths and weaknesses

- The guide repeats the same team pattern at every level and asks for the least bureaucracy that works.[^guide]
- **Weakness:** the guide says that changing or leaving out components limits the benefits.[^guide]
- **Our reading:** its claims of linear growth and doubled value come from its proposer,[^guide] and we read no independent measurement of them.

## How to adopt it

Steps 1, 4 and 5 follow the guide. **Our reading:** steps 2, 3 and 6 are how we would carry out the rest.

1. Run Scrum well in a few teams first, as the reference model.[^guide]
2. Join a few teams, ideally four or five, into a Scrum of Scrums and name its Scrum of Scrums Master.
3. Hold a scaled Daily Scrum and a scaled Retrospective.
4. Form the Product Owner team and its Chief Product Owner.[^guide]
5. Set up the Executive Action Team and the Executive MetaScrum with leaders who will attend.[^guide]
6. Watch productivity, value delivery, quality and sustainability.

## How it goes wrong

- **Leaders keep waterfall habits.** Sutherland says the most common problem he sees is managers who run waterfall above agile teams and use scaling to insulate themselves.[^interview]
- **Only a few Scrum practices are tried.** He says that teams doing so, for example with only the daily stand-up, find that it does not work well, and that the patterns have to be in place before scaling.[^interview]
- **The framework is chosen ad hoc.** A study of 13 implementations, some of them Scrum at Scale, found selection often based on one or two people reading a book or attending a talk.[^conboy-2019]
- **Our reading:** Scrum of Scrums meetings report progress and leave the impediments for next time.

## Problems it addresses

* `cross-team-dependencies`: A Scrum of Scrums, ideally of four or five teams, meets daily and coordinates how the work is done. (the proposer's own material)[^guide]
* `priorities-unaligned`: A Product Owner team and a Chief Product Owner keep one ordered direction, with executives in a MetaScrum at least every Sprint. (the proposer's own material)[^guide]
* `no-regular-improvement`: A scaled Retrospective runs every Sprint. (the proposer's own material)[^guide]

## Problems it is named as not solving

* `code-health-declines`: **Our reading:** The guide describes organization and meetings and leaves engineering practice to the teams.

## The rows the chooser weighs

* Fits `team-count=many`: Scrum of Scrums groups can be nested into larger ones as the number of teams grows. (the proposer's own material)[^guide]
* Strains `team-count=one`: **Our reading:** The guide says to run Scrum well before scaling.

## Relations

* this derived-from [Scrum](scrum.md): The guide scales the Scrum framework and keeps its accountabilities, events and artifacts.
* this derived-from [Scrum of Scrums](scrum-of-scrums.md): It groups teams into a Scrum of Scrums that works as a team and holds a scaled Daily Scrum.
* [Scrum of Scrums](scrum-of-scrums.md) part-of this: Scrum@Scale uses it as the basic unit of scaling.

## Comparisons, combinations and tools

* Comparison: [SAFe, LeSS, Nexus and Scrum@Scale](../compare/scaling-scrum.md)

## Sources

[^guide]: Jeff Sutherland, Scrum Inc (2022). [The Official Scrum@Scale Guide (English source file in the official repository)](https://raw.githubusercontent.com/scrumatscale/official-guide/master/guide-us-english.tex). Primary source, accessed 2026-12-27.

[^interview]: Shaaron A Alvares (2019). [Scrum@Scale: An Interview with Agile Manifesto Co-Author and Scrum Co-Founder Jeff Sutherland](https://www.infoq.com/articles/sutherland-scrum/). Commentary, accessed 2026-12-27.

[^conboy-2019]: Kieran Conboy, Noel Carroll (2019). [Implementing Large-Scale Agile Frameworks: Challenges and Recommendations](https://arxiv.org/abs/1901.08130). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
