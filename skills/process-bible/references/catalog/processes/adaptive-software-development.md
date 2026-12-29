# Adaptive Software Development

`adaptive-software-development` · lifecycle-model · How a team runs · also called ASD

Jim Highsmith's lifecycle of repeated speculate, collaborate and learn cycles, for projects with high speed, high change and uncertainty.

* This page as Markdown: https://process-bible.koeda.me/processes/adaptive-software-development.md
* Origin: Jim Highsmith, 2000
* Starter kit: [Start Adaptive Software Development](../kits/adaptive-software-development.md)
* With AI (no-change-reported): The publisher's page on the 2000 book does not describe a change for AI.[^book]

## Words used here

| Word | What it means here |
|---|---|
| Speculate | The planning phase of a cycle. The method uses this word because a plan is generally seen as something from which deviation means failure.[^review] |
| Collaborate | The building phase, in which components are built, several of which may be in progress at once. The name highlights teamwork as the means of developing fast-changing systems.[^review] |
| Learn | The phase that ends a cycle with a review. The name stresses acknowledging mistakes, reacting to them and expecting requirements to change.[^review] |
| Mission | A coarse frame for the end product, set at Project initiation. All development is steered so that the mission is accomplished, and it may be adjusted.[^review] |
| Emergent order | Order that comes out of a web of connected individuals.[^excerpt][^interview] Highsmith sets it beside imposed order and does not offer it as a complete replacement.[^excerpt] |

## What it solves

- **A plan that treats uncertainty as failure.** The method says "speculate" instead of "plan", because a plan is generally seen as something from which deviation means failure.[^review] Highsmith compares a project to a climb: climbers have a planned route, but adapt to what the mountain presents.[^interview]
- **Results checked late.** Quality reviews at the end of each cycle demonstrate what the software built in that cycle does, with a group of customers present.[^review]
- **Organizations that do not know how to run fast-changing projects.** One goal of the book is to make collaboration the way an organization generates emergent solutions to product development problems.[^excerpt]
- **RAD kept to noncritical projects.** Highsmith writes that RAD had a reputation for shunning discipline and rigor, so many developers kept it to noncritical toy projects. One goal of the book is a path to an adaptive approach on larger projects.[^excerpt]

## What it does not solve

- **Daily engineering practice.** A 2002 review finds very few practices for day-to-day work. It reports that Highsmith's 2002 book names three: iterative development, feature-based planning and customer focus-group reviews.[^review]
- **A ready process to install.** The same review says the philosophy behind the book is largely about building an adaptive culture, and less about specifics. It concludes that the method offers little basis for adoption, and that other methods have to be used with it.[^review]
- **Roles and team structure.** The review says team structures are not described in detail and very few roles are listed. The only roles it reports are an executive sponsor and the participants in joint application development (JAD) sessions.[^review]
- **Releasing.** The review says ASD does not set out how to carry out the final QA and release stage, and stresses capturing the lessons learned.[^review]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| High speed, high change, uncertainty | fits | These are the projects it targets, where the margin for error is small.[^excerpt] |
| A larger project with several teams | fits | **Our reading:** the book aims at larger projects, and a 2002 review notes that ASD does not require teams to sit together.[^excerpt][^review] |
| Mostly support and operations | strains | **Our reading:** a stream of small requests has no single mission to steer cycles by. |
| Customers appear only at milestones | strains | **Our reading:** the cycle review loses the people whose reactions it is meant to collect. |
| Late change is costly, as with hardware | strains | **Our reading:** a method that expects rework is expensive where rework means new parts or new certification. |

## Strengths and weaknesses

- **Strength:** a 2002 review says it provides important philosophy behind the agile movement, with insights on developing complex systems, collaboration and agility in management culture.[^review]
- **Strength:** the same review says it has no built-in limits on where it applies, and offers ways to support teams spread across places and organizations.[^review]
- **Weakness:** the review calls it the most abstract of the methods it compares, from the software development viewpoint. It warns that practitioners may have difficulty putting its new concepts to use.[^review]
- **Our reading:** a team can borrow the word "speculate" and the end-of-cycle review without adopting the whole method.

Records of use are thin. A 2002 review reports that few, if any, experiences of using ASD as is had been reported.[^review] Its status table nevertheless groups ASD with methods for which experience reports were showing up.[^review] We opened no study of an organization using it. The publisher's page prints praise from a reader, John Wolter of Wolter Works, who writes that he improved results over previous projects. He describes loosening control of employees while setting goals and constraints, and says the ASD approach allowed team members to solve unexpected problems and still deliver the product on time.[^book] The publisher chose this testimonial for its own sales page.

## How to adopt it

This is the smallest version we would still call ASD, built from the review's description[^review] and the headings of the planning steps in the book's table of contents.[^contents] We did not read the chapter behind those headings.

1. Write a short mission: what the product is for and what must be true at the end.
2. Fix the project's time-box, then the number of cycles and the length of each. We suggest four weeks, the short end of the typical range, for the first cycle.
3. Give each cycle a short objective statement and assign components to it, with the riskiest early.
4. Invite customers to a review of working software at the end of each cycle.
5. After the review, replan the remaining cycles and change the mission if it was wrong.
6. Take day-to-day practices, testing for one, from another method such as [Extreme Programming](extreme-programming.md).

## How it goes wrong

**Our reading:** the sources we opened report no failures seen in teams using ASD, so the signs below are our own.

- **Our reading:** speculation becomes a plan under another name. The sign is a cycle review that reports how far the team strayed from the component list, and changes nothing in the next one.
- **Our reading:** the cycle turns into a small waterfall. The sign is that no component can be shown until the last week.
- **Our reading:** the review has no customers. The sign is that the team judges its own demo and the next cycle's objectives are copied from the initial schedule.
- **Our reading:** "adaptive" is used to skip the mission. The sign is that two people on the team give different answers about what the project is for.

## Problems it addresses

* `plan-cannot-change`: **Our reading:** It treats a plan as a speculation and replans after reviewing each time-boxed cycle.
* `stakeholder-feedback-late`: **Our reading:** Each cycle ends with a quality review in which customers see the working software.

## Problems it is named as not solving

* `process-inconsistent`: A 2002 review found few guidelines for putting it into use and said other methods have to be used with it. (a study or report)[^review]

## The rows the chooser weighs

* Fits `requirements=unknown`: It targets projects where speed, change and uncertainty are high. (the proposer's own material)[^excerpt]
* Fits `team-count=several`: **Our reading:** The book sets out to scale an adaptive approach to larger projects.
* Strains `work-type=maintenance-operations`: **Our reading:** A stream of small requests has no single mission or end date to plan cycles against.
* Strains `customer-access=milestones-only`: **Our reading:** The learning at the end of a cycle relies on customers looking at the software.
* Strains `cost-of-late-change=high`: **Our reading:** It expects rework, which is costly for hardware or certified parts.

## Relations

* this derived-from [Rapid Application Development](rapid-application-development.md): The publisher says one goal of the book is to add rigor and discipline to the RAD approach.
* this used-with [Extreme Programming](extreme-programming.md): Highsmith said in an interview that ASD may offer one path for scaling Extreme Programming.
* [Manifesto for Agile Software Development](manifesto-for-agile-software-development.md) derived-from this: Its history names representatives of this approach among those at the meeting that produced it.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^book]: Dorset House Publishing (2000). [Adaptive Software Development: A Collaborative Approach to Managing Complex Systems (publisher's book page)](https://www.dorsethouse.com/books/asd.html). Primary source, accessed 2026-12-26.

[^excerpt]: James A. Highsmith III (2000). [Building Better Software (excerpt adapted from the preface and chapter 1 of the book)](http://www.dorsethouse.com/features/excerpts/exasd.html). Primary source, accessed 2026-12-26.

[^contents]: Dorset House Publishing (2000). [Contents of Adaptive Software Development (table of contents only)](http://www.dorsethouse.com/books/asdcontents.html). Primary source, accessed 2026-12-26.

[^interview]: Dorset House Publishing (n.d.). [The Dorset House Quarterly Interviews James A. Highsmith III](https://www.dorsethouse.com/features/interviews/intjh.html). Primary source, accessed 2026-12-26.

[^review]: Pekka Abrahamsson, Outi Salo, Jussi Ronkainen, Juhani Warsta (2002). [Agile Software Development Methods: Review and Analysis (author's version of VTT Publication 478)](https://arxiv.org/abs/1709.08439). Field study or report, accessed 2026-12-26.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
