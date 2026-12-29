# Goal-Directed Design

`goal-directed-design` · framework · Deciding what to build · also called GDD

An interaction design method that models users and their goals from field research as personas, then designs from scenarios, general first and detail later.

* This page as Markdown: https://process-bible.koeda.me/processes/goal-directed-design.md
* Origin: Alan Cooper, 1999
* Starter kit: [Start Goal-Directed Design on one product](../kits/goal-directed-design.md)
* With AI (no-change-reported): A 2007 interview with Kim Goodwin, the latest account of the method by a Cooper designer that we read, says nothing about language models.[^goodwin-2007]

## Words used here

| Word | What it means here |
|---|---|
| Persona | A description of a user, with behaviors and goals, drawn from research.[^goodwin-2007] **Our reading:** marketing uses the word for buyer segments, which is a different thing. |
| Goals | What users are trying to achieve.[^goodwin-2007] A task that does not directly help a persona reach one is a candidate for removal.[^goodwin-2001] |
| Scenarios | Accounts of a persona reaching a goal, used to derive requirements and then to refine the design.[^goodwin-2007] **Our reading:** a tester may hear "test scenario", which is something else. |
| Interaction framework | A first sketch of screens and of movement between them.[^goodwin-2007] |

## What it solves

- **Guessing who the user is.** A persona fixes who the design is for. Goodwin says this counters a "user" who is "a total novice one minute and a technophile the next", and designers designing for themselves.[^goodwin-2001]
- **Tasks nobody needs.** If a task does not directly help a persona reach a goal, the team can try to remove it.[^goodwin-2001]
- **Features with no origin.** Goodwin says every feature traces back to something, mostly user research, and sometimes to a rule such as a healthcare regulation.[^goodwin-2007]
- **Arguments about design choices.** Decisions based on persona goals and design principles are easy to explain and justify, she says.[^goodwin-2001]

## What it does not solve

- **Whether the business works.** Goodwin warns that a product serving only the personas' goals, and not the business's goal of profit, will not succeed.[^goodwin-2007] A 2001 article says user, business and technology plans together set a product's odds of success, and that Cooper's process produces the user plan.[^dubberly-2001] **Our reading:** the accounts we read give no test of demand or price.
- **Making designers.** Goodwin says a designer still has to make an intuitive leap from understanding to a concrete solution.[^goodwin-2001] She also thinks it is probably better for inexperienced designers than some other methods, because it makes that leap smaller.[^goodwin-2001]
- **Our reading:** it does not say how a team should build, plan or release the software. The support phase answers questions that come up in development.[^duan-2020]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Nobody knows how the work is done today | fits | The research looks at tools, mental models, tasks and frustrations in context.[^goodwin-2007] |
| A product not yet in digital form | fits | The team can study competitors or a paper version of it.[^goodwin-2007] |
| Users cannot be reached | strains | **Our reading:** the personas lose their basis. Goodwin says that if a tight schedule leaves no other choice, a few acquaintances who resemble users are better than nothing. Confidence is lower, and she would not expect designers to base a multi-million-dollar development on them.[^goodwin-2007] |
| Releases every few days | strains | **Our reading:** a design finished before programming[^dubberly-2001] is hard to square with that pace. |

A study of personas, not of the whole method, surveyed 203 practitioners; 64 said personas were rarely or never used in their projects. In its interviews, two people with a small, clearly defined user base said personas would not be worth the cost.[^wang-2024]

## Strengths and weaknesses

- **Weakness:** the hypertension team found the original user modeling too general to guide their app, and added its own elements and a statistical clustering step.[^duan-2020]

The hypertension study released four versions of its app, and 143 patients completed a trial of at least two months, grouped by version. Its measure of compliance, blood pressure readings taken as a share of those the management plan required, rose from 0.54 with the first version to 0.73 with the fourth.[^duan-2020] **Our reading:** this compares versions of one app, used by different patients and with doctors involved, so it does not show what the design method added.

In the illness care project, the team interviewed and observed 36 patients, caregivers, physicians, researchers and nurses. It built three parent and child personas, then derived requirements from scenarios.[^fore-2013]

- **Our reading:** a strength is that a feature can be followed back to a persona’s goal and the research behind it, which gives a team grounds to leave features out.

## How to adopt it

1. Observe and interview users where they work. Goodwin says a simple product may need only a few days, and in many cases a complex enterprise application under a month.[^goodwin-2007]
2. Write a small set of personas from the patterns of behavior and goals you saw. She mentions about six for a consumer website and says a complex enterprise application may need 20 or more.[^goodwin-2007] The 2001 article reports Cooper's advice to define one specific user.[^dubberly-2001] **Our reading:** with several personas, expect to choose whom to design for first.
3. Write scenarios in which each persona reaches a goal, and list the requirements they imply.[^goodwin-2007]
4. Sketch the interaction framework, then refine it with more detailed scenarios, with developers involved.[^goodwin-2007]
5. Stay with the developers to answer what the design did not foresee.[^duan-2020]

At Cooper, two people formed the core of a team: an interaction designer and a design communicator, who describes the design and questions it.[^goodwin-2007] **Our reading:** a small company can give the second role to whoever will write the design down and push back.

## How it goes wrong

- **Personas written from a desk.** Goodwin describes the most effective ones as distilled from interview and observation data.[^goodwin-2007] **Our reading:** the sign is a persona nobody can trace to a person the team met.
- **One real person as the persona.** Goodwin calls this dangerous, because an individual has quirks that do not necessarily represent others.[^goodwin-2007]
- **A persona with no scenario.** Goodwin compares it to an interesting character with no story to tell. A persona alone will not get a team a good design, she says.[^goodwin-2007]
- **Testing as the cure.** Goodwin says usability testing finds many problems in a deeply flawed design without necessarily pointing to a fix.[^goodwin-2001]
- **Our reading:** the team makes personas, pins them to the wall and builds from the old feature list. The sign is a backlog item that names no persona or goal.

## Problems it addresses

* `user-needs-unknown`: The team observes and interviews people where they use a product, and builds personas from the behavior and goals it saw. (the proposer's own material)[^goodwin-2007]
* `goals-disconnected-from-features`: Each feature is meant to trace back to something, mostly user research. (the proposer's own material)[^goodwin-2007]

## Problems it is named as not solving

* `building-unwanted-things`: **Our reading:** It studies what people are trying to do, and in the accounts we read it has no step that tests whether they will adopt or pay for the result.
* `discovery-stops-at-delivery`: **Our reading:** Its research comes at the start, and we found no routine for going back to users while developers build.

## The rows the chooser weighs

* Fits `requirements=unknown`: It starts with research into how people work, what frustrates them and where the opportunities are. (the proposer's own material)[^goodwin-2007]
* Fits `work-type=new-product`: The research can study a competitor's product or a paper version of something that does not yet exist in digital form. (the proposer's own material)[^goodwin-2007]
* Strains `customer-access=milestones-only`: **Our reading:** The personas depend on interviews and observation of real users.
* Strains `release-cadence=continuous`: **Our reading:** A 2001 article quotes Cooper asking for products to be designed completely before any programming begins.

## Relations

* this alternative-to [Contextual Design](contextual-design.md): Our reading is that both observe people at work before designing for them.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^dubberly-2001]: Hugh Dubberly (2001). [Alan Cooper and the Goal Directed Design Process](https://www.dubberly.com/articles/alan-cooper-and-the-goal-directed-design-process.html). Commentary, accessed 2026-12-27.

[^goodwin-2001]: Kim Goodwin (2001). [Personas and Goal-Directed Design: An Interview with Kim Goodwin](https://articles.centercentre.com/goodwin_interview/). Primary source, accessed 2026-12-27.

[^goodwin-2007]: Christine Perfetti (2007). [Goal-Directed Design: An Interview with Kim Goodwin](https://articles.centercentre.com/goal_directed_design/). Primary source, accessed 2026-12-27.

[^fore-2013]: David Fore, Linda M. Goldenhar, Peter A. Margolis, Michael Seid (2013). [Using Goal-Directed Design to Create a Novel System for Improving Chronic Illness Care (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=PMCID:PMC3841377&format=json&resultType=core). Field study or report, accessed 2026-12-27.

[^duan-2020]: Huilong Duan, Zheyu Wang, Yumeng Ji, Li Ma, Fang Liu, Mingwei Chi, Ning Deng, Jiye An (2020). [Using Goal-Directed Design to Create a Mobile Health App to Improve Patient Compliance With Hypertension Self-Management: Development and Deployment](https://www.ebi.ac.uk/europepmc/webservices/rest/PMC7064970/fullTextXML). Field study or report, accessed 2026-12-27.

[^wang-2024]: Yi Wang, Chetan Arora, Xiao Liu, Thuong Hoang, Vasudha Malhotra, Ben Cheng, John Grundy (2024). [Who Uses Personas in Requirements Engineering: The Practitioners' Perspective](https://arxiv.org/abs/2403.15917). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
