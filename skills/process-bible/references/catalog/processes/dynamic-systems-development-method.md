# Dynamic Systems Development Method

`dynamic-systems-development-method` · framework · How a team runs · also called DSDM, DSDM Atern, DSDM Agile Project Framework

A framework for delivery that fixes time and resources and varies how much is delivered.

* This page as Markdown: https://process-bible.koeda.me/processes/dynamic-systems-development-method.md
* Origin: DSDM Consortium, 1994
* Starter kit: [Start DSDM](../kits/dynamic-systems-development-method.md)
* With AI (no-change-reported): The DSDM material read for this page does not mention AI agents.

## Words used here

| Word | What it means here |
|---|---|
| Timebox | A period with a fixed end inside which work is planned; lower priorities are withdrawn if it runs short.[^review-2002][^koi-akrofi-2019] |
| MoSCoW | A sorting of requirements into Must have, Should have, Could have and Won't have this time.[^koi-akrofi-2019] |
| Feasibility study | The first phase, which assesses whether DSDM suits the project, whether the project is technically possible and what the risks are.[^review-2002] **Our reading:** it is not a market study. |
| Ambassador User | A role for someone from the future user community who brings its knowledge into the project and tells other users about progress.[^review-2002] |
| Iterations | Repeated passes of work, each done as a timebox.[^review-2002] |

## What it solves

- **Scope fights against a date.** A vendor account says time, cost and quality are held while scope varies.[^caine-2011] Timeboxing and MoSCoW prioritization are presented as two key practices.[^talk-2016] MoSCoW sorts requirements into Must have, Should have, Could have and Won't have this time, and the Should and Could items are withdrawn first when the date is threatened.[^koi-akrofi-2019]
- **Specifications that are wrong or out of date.** At launch the consortium argued that a specification may itself be inaccurate or out of date. The method used an incremental working model in place of formal specifications.[^launch-1995]
- **Releases that miss their dates.** An account of a software vendor, Infonic, reports that a release slipped by three months. In the twelve months after it, three releases were delivered on time and in budget with the same resources. The account credits this to changes that began with adopting DSDM Atern.[^caine-2011]
- **Our reading:** that account is one company, written by a consultant who worked there. It shows what happened after the change and has no comparison group.

## What it does not solve

- **Detailed engineering practice.** A 2010 comparative review, citing the 1997 book, reports that DSDM details no practices, because each organization differs, and tells organizations to develop their own. The reviewers say concrete guidance on how to develop them is not provided.[^review-2010] **Our reading:** plan for coding, review and integration practices from elsewhere. This statement is about the 1997 book.
- **Our reading:** its feasibility study is a weak test of whether people want the product. The 1997 description has it assess whether DSDM suits the project, whether the project is technically possible and what the risks are.[^review-2002] Test demand with another method.
- **Our reading:** a priority list does not make the remaining work smaller. If nearly everything is a Must have, nothing is left to withdraw when time runs short.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements flexible and only set at a high level | fits | The suitability filter from the 1997 book asks for this.[^review-2002] |
| Detailed requirements fixed before development | strains | The same filter says the benefits will not be achieved.[^review-2002] |
| Users cannot take part throughout | strains | The 1997 principles call active user involvement imperative.[^review-2002] |
| Function visible at the user interface, user groups clearly identified | fits | A 1995 report on the launch gives both as conditions.[^launch-1995] |
| Computationally complex software | strains | The same report says the application cannot be computationally complex.[^launch-1995] |
| Contract that fixes scope | strains | **Our reading:** scope is what the method gives up to hold the date. |

The 1997 book also suggests DSDM applies more easily to business systems than to engineering or scientific applications.[^review-2002]

## Strengths and weaknesses

- **Our reading:** the team can agree what will give way before the pressure arrives. The vendor account says MoSCoW provides transparent high-level priority setting and a way to control the contingency.[^caine-2011]
- **Strength:** the 1997 version covers more of the life cycle than many agile methods. The 2002 review says DSDM and RUP provide full coverage and do not need other approaches to support software development.[^review-2002]
- **Our reading:** it is heavy. The 1997 description has 15 roles and five phases with their own outputs, which is a lot for a team of three.[^review-2002]
- **Weakness:** the published evidence is thin. The 2002 review says the eight case studies in the 1997 book show that DSDM is a viable alternative for RAD. It found no identifiable research outside the consortium, although it also classes DSDM as "active", with experience reports and research.[^review-2002] A 2010 review calls empirical support for DSDM in the agile literature almost nonexistent.[^review-2010] A survey of agile practitioners for a 2011 master's thesis had 468 complete responses, and only four of those people named DSDM as their main agile approach, too few for its authors to conclude much.[^kongyai-2011]

## How to adopt it

Steps 2 to 4 follow the accounts of DSDM cited above. Steps 1, 5 and 6 are our reading.

1. Name a sponsor who can decide, and at least one user who will take part throughout.
2. Run a short feasibility study. Say no to DSDM if the date is not real or the users are not available.[^review-2002]
3. Agree the high-level requirements and sort them with MoSCoW. Keep enough Should have and Could have items to give up.[^koi-akrofi-2019]
4. Set a timebox and do not move its end. The 2002 review gives a few days to a few weeks as typical.[^review-2002]
5. Let users review what is built inside the timebox, and test as you go.
6. At the end, record what was withdrawn and decide where it goes.

## How it goes wrong

- **Users do not take part.** The 1997 book's filter warns that if the project is not really time-constrained and users therefore do not participate, developers may get frustrated and start guessing what is needed.[^review-2002]
- **Managers may still want to set the estimates.** The vendor account says managers may remain tempted to influence estimates after adoption, for example by insisting that a task takes a set number of days.[^caine-2011]
- **Defects lose to new features.** The same account says that at a software vendor, developers focus on new functions, and bugs stay unfixed unless someone escalates them. Infonic planned one timebox for fixing defects at the start of a release and one for regression testing at the end.[^caine-2011]
- **Team decisions are checked again above the team.** A comment from one of the four DSDM users in the 2011 survey says decisions are reviewed again by the product owner and a manager before the timeboxes are decided.[^kongyai-2011]

## Problems it addresses

* `scope-priority-fights`: A vendor account says it holds time, cost and quality and varies scope with MoSCoW priorities. (a study or report)[^caine-2011]
* `requirements-unstatable`: At its 1995 launch the consortium said the method replaced formal specifications with an incremental working model, a press report records. (a study or report)[^launch-1995]
* `dates-slip`: An account of one software vendor that adopted DSDM Atern reports three releases on time in the twelve months after a late one. (a study or report)[^caine-2011]

## Problems it is named as not solving

* `code-health-declines`: A 2010 comparative review, citing the 1997 book, reports that DSDM leaves detailed practices to each organization. (a study or report)[^review-2010]

## The rows the chooser weighs

* Fits `requirements=evolving`: A 2002 review reports that the 1997 suitability filter asks for flexible requirements, specified only at a high level. (a study or report)[^review-2002]
* Strains `requirements=fixed-upfront`: The 1997 filter, as the review reports it, says the benefits will not be achieved if detailed requirements are fixed before developers start. (a study or report)[^review-2002]
* Strains `customer-access=milestones-only`: A 2002 review reports that the 1997 principles call active user involvement imperative. (a study or report)[^review-2002]
* Strains `work-type=fixed-scope-contract`: **Our reading:** The method varies scope to hold the date, and such a contract takes that option away.

## Relations

* this derived-from [Rapid Application Development](rapid-application-development.md): A talk co-presented by a DSDM Consortium director says DSDM evolved from RAD.
* this used-with [Timeboxing](timeboxing.md): Its iterations are timeboxes, and each one has to end within its box.
* this used-with [Scrum](scrum.md): A 2019 literature review says DSDM is designed to complement other agile approaches such as Scrum.
* this used-with [PRINCE2](prince2.md): A 2019 literature review says DSDM is designed to be tailored easily to traditional methods such as PRINCE2.
* [Manifesto for Agile Software Development](manifesto-for-agile-software-development.md) derived-from this: Its history names representatives of this method among those at the meeting that produced it.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^launch-1995]: CBR Staff Writer (1995). [Dynamic Systems Consortium Launches RAD Method](https://www.techmonitor.ai/technology/dynamic_systems_consortium_launches_rad_method). Commentary, accessed 2026-12-26.

[^talk-2016]: Vic Page, Roly Stimson (2016). [Essentializing the DSDM Agile Project Framework (conference slides)](https://www.ivarjacobson.com/files/field_iji_file/article/essentializingdsdm_1.pdf). Primary source, accessed 2026-12-26.

[^review-2002]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)](https://arxiv.org/abs/1709.08439). Commentary, accessed 2026-12-26.

[^review-2010]: Pekka Abrahamsson, Nilay Oza, Mikko T. Siponen (2010). [Agile Software Development Methods: A Comparative Review](https://arxiv.org/abs/1903.10913). Commentary, accessed 2026-12-26.

[^koi-akrofi-2019]: Godfred Yaw Koi-Akrofi, Joyce Koi-Akrofi, Henry Akwetey Matey (2019). [Understanding the Characteristics, Benefits and Challenges of Agile IT Project Management: A Literature Based Perspective](https://arxiv.org/abs/1910.06218). Commentary, accessed 2026-12-26.

[^caine-2011]: Matthew Caine (2011). [DSDM Atern Enables More than Just Agility](https://www.agilealliance.org/wp-content/uploads/2016/01/DSDM-Enables-More-than-Just-Agility-Final-EN-2-For-Viewing.pdf). Field study or report, accessed 2026-12-26.

[^kongyai-2011]: Budsadee Kongyai, Edi Edi (2011). [Adaptation of Agile Practices: A Systematic Review and Survey (master's thesis)](https://www.diva-portal.org/smash/get/diva2:832040/FULLTEXT01.pdf). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
