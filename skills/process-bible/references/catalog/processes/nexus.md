# Nexus

`nexus` · framework · Many teams together

Ken Schwaber's framework that adds an integration team and dependency events around Scrum for about three to nine teams.

* This page as Markdown: https://process-bible.koeda.me/processes/nexus.md
* Origin: Ken Schwaber, Scrum.org, 2015
* Starter kit: [Start Nexus](../kits/nexus.md)
* With AI (no-change-reported): The sources read for this page do not discuss AI.[^guide]

## Words used here

| Word | What it means here |
|---|---|
| Integrated Increment | All the integrated work of the Nexus, which must be usable and potentially releasable.[^guide] |
| Nexus Integration Team | A Product Owner, a Scrum Master and members who coordinate and are accountable for the teams' work coming together.[^guide] **Our reading:** it is not there to do every team's merging for them. |
| Sprint | The fixed period that all the teams work in, with at least one integrated, finished increment by its end.[^guide] |
| Refinement | Here also work across teams: forecasting which team will take which item, and finding the dependencies between them.[^guide] |

## What it solves

- **Integration that nobody owns.** The Integration Team is accountable for all teams' work coming together.[^guide]
- **Dependencies found too late.** Refinement across teams identifies which team will take which item and what depends on what.[^guide]
- **Integration put off.** Schwaber wrote that many scaled efforts delay integration, and that Nexus requires it at Sprint boundaries.[^blog]
- **Problems that stay in one team.** The retrospective runs in three parts, so shared issues reach every team and return as actions.[^guide]

## What it does not solve

- **Our reading:** it covers the software development of a product. Schwaber described its scope as starting from an existing backlog, budget, goal and scope.[^qa]
- **Our reading:** it sets no method for choosing which products an organization funds.
- **Our reading:** an Integration Team cannot make a code base easy to integrate. The tests and architecture have to support it.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Three to nine teams on one product | fits | This is the range the guide describes.[^guide] |
| Many dependencies between teams | fits | Refinement exists to find and reduce them.[^guide] |
| Ten or more teams | strains | **Our reading:** the guide stops at about nine. |
| Teams on unrelated products | strains | **Our reading:** the framework rests on one backlog and one increment. |

## Strengths and weaknesses

- Schwaber writes that it builds on Scrum, so teams keep what they know.[^blog]
- **Our reading:** it is rigid. The guide says its roles, artifacts, events and rules cannot be changed, and that using parts is not Nexus.[^guide]
- **Our reading:** a representative's daily meeting adds one more step between a developer and the problem that another team caused.

## How to adopt it

**Our reading:** these six steps are one order in which teams that already run Scrum could put Nexus in place.

1. Put the teams on one Product Backlog with one Product Owner.
2. Form the Integration Team and give its work priority over members' other work.
3. Agree one Definition of Done for the Integrated Increment.
4. Refine items until teams can take them with few dependencies.
5. Integrate into a shared environment often, at least daily.
6. At each retrospective, ask what was left undone and why.

## How it goes wrong

- **Our reading:** the Integration Team does the integrating alone, although the guide has the teams develop and integrate their own work.[^guide]
- **Only parts are used.** The guide says that the result is then not Nexus.[^guide]
- **Framework terms mean different things to different people.** A study of 13 implementations names Nexus among the frameworks in its summary, though its table of cases names no Nexus adoption, and found inconsistent understanding of concepts.[^conboy-2019]
- **Our reading:** the daily meeting becomes a status report and dependencies are recorded but not removed.

## Problems it addresses

* `late-integration`: An Integration Team is accountable for an Integrated Increment at least every Sprint. (the proposer's own material)[^guide]
* `cross-team-dependencies`: Refinement, planning and a daily meeting make dependencies visible and try to remove them. (the proposer's own material)[^guide]
* `unfinished-counted-done`: All teams follow one Definition of Done for the Integrated Increment. (the proposer's own material)[^guide]

## Problems it is named as not solving

* `priorities-unaligned`: **Our reading:** One Product Backlog orders the work of one product, and nothing in the guide ties separate products together.

## The rows the chooser weighs

* Fits `team-count=several`: The guide describes about three to nine Scrum Teams on one Product Backlog. (the proposer's own material)[^guide]
* Strains `team-count=many`: **Our reading:** The guide stops at about nine teams.
* Strains `team-count=one`: **Our reading:** With one team there is nothing to integrate across teams.

## Relations

* this derived-from [Scrum](scrum.md): The guide uses Scrum as its building block and keeps its roles, while adding to its events and replacing the team Sprint Reviews with one Nexus Sprint Review.
* this reaction-to [Scaled Agile Framework](scaled-agile-framework.md): Schwaber said that the appearance of SAFe and DaD motivated him to write it.
* this derived-from [Scrum of Scrums](scrum-of-scrums.md): Schwaber said the Scrum of Scrums is now part of the Nexus Daily Scrum.
* this alternative-to [Large-Scale Scrum](large-scale-scrum.md): Both keep one Product Backlog for several teams; Nexus adds a team that owns integration.

## Comparisons, combinations and tools

* Comparison: [SAFe, LeSS, Nexus and Scrum@Scale](../compare/scaling-scrum.md)

## Sources

[^guide]: Ken Schwaber, Scrum.org (2015). [Nexus Guide, The Definitive Guide to Nexus: The exoskeleton of scaled Scrum development (version 1.0, July 2015)](https://kenschwaber.files.wordpress.com/2015/06/nexusguide_v1-0.pdf). Primary source, accessed 2026-12-27.

[^blog]: Ken Schwaber (2015). [Nexus](https://kenschwaber.wordpress.com/2015/09/14/nexus/). Primary source, accessed 2026-12-27.

[^qa]: Ben Linders (2015). [Nexus Guide for Scrum is Published](https://www.infoq.com/news/2015/09/nexus-guide-scrum-published/). Commentary, accessed 2026-12-27.

[^conboy-2019]: Kieran Conboy, Noel Carroll (2019). [Implementing Large-Scale Agile Frameworks: Challenges and Recommendations](https://arxiv.org/abs/1901.08130). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
