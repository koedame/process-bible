---
type: Process
title: Goal-Directed Design
description: An interaction design method that models users and their goals from field research as personas, then designs from scenarios, general first and detail later.
x-pb-id: goal-directed-design
x-pb-aliases: [GDD]
x-pb-kind: framework
x-pb-layer: deciding-what
x-pb-origin:
  by: [Alan Cooper]
  year: 1999
  source: dubberly-2001
x-pb-relations:
  - to: contextual-design
    type: alternative-to
    note: Our reading is that both observe people at work before designing for them.
x-pb-solves:
  - problem: user-needs-unknown
    how: The team observes and interviews people where they use a product, and builds personas from the behavior and goals it saw.
    evidence: origin
    source: goodwin-2007
  - problem: goals-disconnected-from-features
    how: Each feature is meant to trace back to something, mostly user research.
    evidence: origin
    source: goodwin-2007
x-pb-does-not-solve:
  - problem: building-unwanted-things
    how: It studies what people are trying to do, and in the accounts we read it has no step that tests whether they will adopt or pay for the result.
    evidence: reading
  - problem: discovery-stops-at-delivery
    how: Its research comes at the start, and we found no routine for going back to users while developers build.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: It starts with research into how people work, what frustrates them and where the opportunities are.
    evidence: origin
    source: goodwin-2007
  - when: { work-type: new-product }
    effect: fits
    why: The research can study a competitor's product or a paper version of something that does not yet exist in digital form.
    evidence: origin
    source: goodwin-2007
  - when: { customer-access: milestones-only }
    effect: strains
    why: The personas depend on interviews and observation of real users.
    evidence: reading
  - when: { release-cadence: continuous }
    effect: strains
    why: A 2001 article quotes Cooper asking for products to be designed completely before any programming begins.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: A 2007 interview with Kim Goodwin, the latest account of the method by a Cooper designer that we read, says nothing about language models.
  source: goodwin-2007
x-pb-sources:
  - key: dubberly-2001
    title: Alan Cooper and the Goal Directed Design Process
    author: [Hugh Dubberly]
    year: 2001
    url: https://www.dubberly.com/articles/alan-cooper-and-the-goal-directed-design-process.html
    kind: commentary
    accessed: 2026-12-27
  - key: goodwin-2001
    title: "Personas and Goal-Directed Design: An Interview with Kim Goodwin"
    author: [Kim Goodwin]
    year: 2001
    url: https://articles.centercentre.com/goodwin_interview/
    kind: primary
    accessed: 2026-12-27
  - key: goodwin-2007
    title: "Goal-Directed Design: An Interview with Kim Goodwin"
    author: [Christine Perfetti]
    year: 2007
    url: https://articles.centercentre.com/goal_directed_design/
    kind: primary
    accessed: 2026-12-27
  - key: fore-2013
    title: "Using Goal-Directed Design to Create a Novel System for Improving Chronic Illness Care (abstract)"
    author: [David Fore, Linda M. Goldenhar, Peter A. Margolis, Michael Seid]
    year: 2013
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=PMCID:PMC3841377&format=json&resultType=core
    kind: field
    accessed: 2026-12-27
  - key: duan-2020
    title: "Using Goal-Directed Design to Create a Mobile Health App to Improve Patient Compliance With Hypertension Self-Management: Development and Deployment"
    author: [Huilong Duan, Zheyu Wang, Yumeng Ji, Li Ma, Fang Liu, Mingwei Chi, Ning Deng, Jiye An]
    year: 2020
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/PMC7064970/fullTextXML
    kind: field
    accessed: 2026-12-27
  - key: schmidbauer-2026
    title: "Know Your Qubits, Know Your Users: Personas for Quantum Software"
    author: [Lukas Schmidbauer, Joshua Ammermann, Laura Schulz, Jose Garcia-Alonso, Robert Wille, Sebastian Feld, Ina Schaefer, Wolfgang Mauerer]
    year: 2026
    url: https://arxiv.org/abs/2608.18598
    kind: field
    accessed: 2026-12-27
  - key: wang-2024
    title: "Who Uses Personas in Requirements Engineering: The Practitioners' Perspective"
    author: [Yi Wang, Chetan Arora, Xiao Liu, Thuong Hoang, Vasudha Malhotra, Ben Cheng, John Grundy]
    year: 2024
    url: https://arxiv.org/abs/2403.15917
    kind: field
    accessed: 2026-12-27
  - key: lazik-2025
    title: "The Impostor is Among Us: Can Large Language Models Capture the Complexity of Human Personas?"
    author: [Christopher Lazik, Christopher Katins, Charlotte Kauter, Jonas Jakob, Caroline Jay, Lars Grunske, Thomas Kosch]
    year: 2025
    url: https://arxiv.org/abs/2501.04543
    kind: field
    accessed: 2026-12-27
x-pb-kit: goal-directed-design
x-pb-reviewed: 2026-12-27
---
Goal-Directed Design is an interaction design method from Alan Cooper and his company that starts from what users are trying to achieve. The team researches people, describes them as personas with behaviors and goals, and uses scenarios about those personas to derive requirements and then the design.[^goodwin-2007]

## At a glance

![A time axis in six phases: lines from many observed people rise to three personas and on to requirements and a framework, then step down into detail to a gate before programming, dated 2001, followed by a support phase, dated 2020](goal-directed-design.svg)

Time runs from left to right, and height shows how general the work is. Research with particular people is condensed into personas. Pairing personas with scenarios yields requirements and then an interaction framework, a first sketch of screens and movement between them. Scenarios at increasing detail then refine it down to the pixel, with iteration.[^goodwin-2007] The gate marks Cooper's rule, quoted in 2001, that design is complete before programming begins.[^dubberly-2001] The six phase names, including a support phase during and after development, follow a 2020 paper's account.[^duan-2020]

**Our reading:** records of use outside Cooper's company are few. The three cited here are a chronic illness care project,[^fore-2013] a hypertension app[^duan-2020] and a paper on quantum software that used its early steps.[^schmidbauer-2026] Nothing we read of these three tests the method against another one.

## Words used here

| Word | What it means here |
|---|---|
| Persona | A description of a user, with behaviors and goals, drawn from research.[^goodwin-2007] **Our reading:** marketing uses the word for buyer segments, which is a different thing. |
| Goals | What users are trying to achieve.[^goodwin-2007] A task that does not directly help a persona reach one is a candidate for removal.[^goodwin-2001] |
| Scenarios | Accounts of a persona reaching a goal, used to derive requirements and then to refine the design.[^goodwin-2007] **Our reading:** a tester may hear "test scenario", which is something else. |
| Interaction framework | A first sketch of screens and of movement between them.[^goodwin-2007] |

## Where it comes from

A 2001 article describes what Cooper was answering: software gathering feature upon feature, with the list of requested features often becoming the product plan. It reports five changes he asked for: design before programming, give design and programming to different people, hold designers responsible for quality, design for a named persona, and work in pairs.[^dubberly-2001]

Kim Goodwin, then Director of Design at Cooper, recalled that Alan Cooper had the persona idea while asking himself who was really using a product and what they wanted to accomplish. At first a persona was little more than a name, an occupation and goals; the company's designers later grounded it in ethnographic research.[^goodwin-2001]

A 2001 article cites Cooper's 1999 book *The Inmates Are Running the Asylum* for his argument that the way software is built has to change, and this page gives that year.[^dubberly-2001] We did not establish when the method's name was first used. A 2020 paper cites the 2014 edition of Cooper's *About Face* in its account of the method.[^duan-2020] We have not read either book.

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

## How it goes wrong

- **Personas written from a desk.** Goodwin describes the most effective ones as distilled from interview and observation data.[^goodwin-2007] **Our reading:** the sign is a persona nobody can trace to a person the team met.
- **One real person as the persona.** Goodwin calls this dangerous, because an individual has quirks that do not necessarily represent others.[^goodwin-2007]
- **A persona with no scenario.** Goodwin compares it to an interesting character with no story to tell. A persona alone will not get a team a good design, she says.[^goodwin-2007]
- **Testing as the cure.** Goodwin says usability testing finds many problems in a deeply flawed design without necessarily pointing to a fix.[^goodwin-2001]
- **Our reading:** the team makes personas, pins them to the wall and builds from the old feature list. The sign is a backlog item that names no persona or goal.

## How to adopt it

1. Observe and interview users where they work. Goodwin says a simple product may need only a few days, and in many cases a complex enterprise application under a month.[^goodwin-2007]
2. Write a small set of personas from the patterns of behavior and goals you saw. She mentions about six for a consumer website and says a complex enterprise application may need 20 or more.[^goodwin-2007] The 2001 article reports Cooper's advice to define one specific user.[^dubberly-2001] **Our reading:** with several personas, expect to choose whom to design for first.
3. Write scenarios in which each persona reaches a goal, and list the requirements they imply.[^goodwin-2007]
4. Sketch the interaction framework, then refine it with more detailed scenarios, with developers involved.[^goodwin-2007]
5. Stay with the developers to answer what the design did not foresee.[^duan-2020]

At Cooper, two people formed the core of a team: an interaction designer and a design communicator, who describes the design and questions it.[^goodwin-2007] **Our reading:** a small company can give the second role to whoever will write the design down and push back.

## How it relates

**Our reading:** [Contextual Design](contextual-design.md) is an alternative, traced on its page to contextual inquiry. Both observe people at work before designing for them.

## What changes with AI

The interviews and article on the method that we read date from 2001 and 2007 and describe nothing about language models.[^dubberly-2001][^goodwin-2001][^goodwin-2007] We read no later statement from Cooper or Goodwin on the subject, and did not read their books.

- A 2025 study compared ten personas written by people with experience in human-computer interaction with ten generated by GPT-4o. On average, its 54 lay participants rated the human ones as more likely human-written and the generated ones as more likely AI-generated. They also rated the generated ones clearer, more consistent, more positive and more informative, and also more stereotyped.[^lazik-2025]
- The human authors in that study were not regular persona designers, and it did not test the personas in design work.[^lazik-2025]
- **Our reading:** a persona generated from a prompt alone is not this method's persona, which comes from observed users.[^goodwin-2007] A model may help sort interview notes. Check each trait in its draft against something a person said or did.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^dubberly-2001]: Hugh Dubberly (2001). [Alan Cooper and the Goal Directed Design Process](https://www.dubberly.com/articles/alan-cooper-and-the-goal-directed-design-process.html). Commentary, accessed 2026-12-27.

[^goodwin-2001]: Kim Goodwin (2001). [Personas and Goal-Directed Design: An Interview with Kim Goodwin](https://articles.centercentre.com/goodwin_interview/). Primary source, accessed 2026-12-27.

[^goodwin-2007]: Christine Perfetti (2007). [Goal-Directed Design: An Interview with Kim Goodwin](https://articles.centercentre.com/goal_directed_design/). Primary source, accessed 2026-12-27.

[^fore-2013]: David Fore, Linda M. Goldenhar, Peter A. Margolis, Michael Seid (2013). [Using Goal-Directed Design to Create a Novel System for Improving Chronic Illness Care (abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=PMCID:PMC3841377&format=json&resultType=core). Field study or report, accessed 2026-12-27.

[^duan-2020]: Huilong Duan, Zheyu Wang, Yumeng Ji, Li Ma, Fang Liu, Mingwei Chi, Ning Deng, Jiye An (2020). [Using Goal-Directed Design to Create a Mobile Health App to Improve Patient Compliance With Hypertension Self-Management: Development and Deployment](https://www.ebi.ac.uk/europepmc/webservices/rest/PMC7064970/fullTextXML). Field study or report, accessed 2026-12-27.

[^schmidbauer-2026]: Lukas Schmidbauer, Joshua Ammermann, Laura Schulz, Jose Garcia-Alonso, Robert Wille, Sebastian Feld, Ina Schaefer, Wolfgang Mauerer (2026). [Know Your Qubits, Know Your Users: Personas for Quantum Software](https://arxiv.org/abs/2608.18598). Field study or report, accessed 2026-12-27.

[^wang-2024]: Yi Wang, Chetan Arora, Xiao Liu, Thuong Hoang, Vasudha Malhotra, Ben Cheng, John Grundy (2024). [Who Uses Personas in Requirements Engineering: The Practitioners' Perspective](https://arxiv.org/abs/2403.15917). Field study or report, accessed 2026-12-27.

[^lazik-2025]: Christopher Lazik, Christopher Katins, Charlotte Kauter, Jonas Jakob, Caroline Jay, Lars Grunske, Thomas Kosch (2025). [The Impostor is Among Us: Can Large Language Models Capture the Complexity of Human Personas?](https://arxiv.org/abs/2501.04543). Field study or report, accessed 2026-12-27.
