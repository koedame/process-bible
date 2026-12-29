---
type: Process
title: Service Design
description: A field of practice that researches, devises, prototypes and implements a whole service, both what customers meet and what the organization does behind it.
x-pb-id: service-design
x-pb-kind: framework
x-pb-layer: deciding-what
x-pb-aliases: [Service design thinking]
x-pb-origin:
  by: [Several authors]
  year: 1991
  source: kramer-2022
x-pb-relations:
  - to: design-thinking
    type: confused-with
    note: The website of This is Service Design Doing heads one section "Service Design (Thinking), applied".
  - to: experience-based-co-design
    type: used-with
    note: The abstract of a review of service design in healthcare names applying experience-based co-design among the challenges projects faced.
x-pb-solves:
  - problem: user-needs-unknown
    how: Its research and journey maps are meant to record what customers go through, which a team's own picture of it can miss.
    evidence: origin
    source: tisdd-journey
  - problem: fragmented-service
    how: It takes the whole service as the thing to design, across channels and the work behind them.
    evidence: reading
x-pb-does-not-solve:
  - problem: usability-problems-stay
    how: A team can hand over a design that names usability fixes and still not see them made, when factors inside the organization that has to implement it get in the way.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: Research is one of its core activities, so the team need not know the solution at the start.
    evidence: reading
  - when: { team-count: many }
    effect: strains
    why: One customer task can cross units and organizations that each plan their own work.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: The handbook's method warns that maps by people with only superficial or abstract knowledge of the experience are often very biased.
    evidence: origin
    source: tisdd-journey
x-pb-ai-era:
  status: changed
  summary: The authors of This is Service Design Doing are preparing a second edition with new writing on service design and AI.
  source: tisdd-home
x-pb-sources:
  - key: tisdd-home
    title: This is Service Design Doing (website of the book)
    author: [Marc Stickdorn, Markus Hormess, Adam Lawrence, Jakob Schneider]
    year: n.d.
    url: https://www.thisisservicedesigndoing.com/
    kind: primary
    accessed: 2026-12-27
  - key: tisdd-methods
    title: "#TiSDD Method Library"
    author: [Marc Stickdorn, Markus Hormess, Adam Lawrence, Jakob Schneider]
    year: n.d.
    url: https://www.thisisservicedesigndoing.com/methods
    kind: primary
    accessed: 2026-12-27
  - key: tisdd-journey
    title: "#TiSDD Method: Co-creating journey maps"
    author: [Marc Stickdorn, Markus Hormess, Adam Lawrence, Jakob Schneider]
    year: n.d.
    url: https://www.thisisservicedesigndoing.com/methods/journey-mapping
    kind: primary
    accessed: 2026-12-27
  - key: govuk-whole-problem
    title: "Service Standard point 2: Solve a whole problem for users (GOV.UK Service Manual)"
    author: Government Digital Service
    year: 2026
    url: https://www.gov.uk/service-manual/service-standard/point-2-solve-a-whole-problem
    kind: commentary
    accessed: 2026-12-27
  - key: kramer-2022
    title: "Designing for Cervical Cancer Screening in Rural Nicaragua: A Case Study in the Informal Emergence of Complex Human-Centered Service Design"
    author: [Julia Kramer, Vivek Rao, Alice Agogino]
    year: 2022
    url: https://www.ijdesign.org/index.php/IJDesign/article/view/4154/994
    kind: field
    accessed: 2026-12-27
  - key: magyari-2023
    title: "Service Blueprinting for Better Collaboration in Human-Centric AI: The Design of a Digital Scribe for Orthopedic Consultations"
    author: [Reka Magyari, Fernando Secomandi]
    year: 2023
    url: https://www.ijdesign.org/index.php/IJDesign/article/view/4911/1048
    kind: field
    accessed: 2026-12-27
  - key: lin-2011
    title: "Service Design and Change of Systems: Human-Centered Approaches to Implementing and Spreading Service Design"
    author: [Mike Lin, Bobby Hughes, Mary Katica, Christi Dining-Zuber, Paul Plsek]
    year: 2011
    url: https://www.ijdesign.org/index.php/IJDesign/article/view/928/348
    kind: field
    accessed: 2026-12-27
  - key: sanden-2020
    title: "Autonomous cleaning robot as a service (master's thesis, Linköping University)"
    author: [Pernilla Sandén, Jeff Pertot]
    year: 2020
    url: https://www.diva-portal.org/smash/get/diva2:1444501/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
  - key: bailey-2010
    title: "Case: Innovating implementation and design of services within the public sector (ServDes 2010)"
    author: Stuart G. Bailey
    year: 2010
    url: https://radar.gsa.ac.uk/84/1/Implementing_Service_Design_in_Public_Sector_ServDes_Case-SBailey(final).pdf
    kind: field
    accessed: 2026-12-27
  - key: vaz-2024
    title: "Service design for the transformation of healthcare systems: A systematic review of literature (abstract, as registered with Crossref)"
    author: [Noe Vaz, Cláudia Affonso Silva Araujo]
    year: 2024
    url: https://api.crossref.org/works/10.1177/09514848231194846
    kind: field
    accessed: 2026-12-27
x-pb-kit: service-design
x-pb-reviewed: 2026-12-27
---
Service design is work on a service as a whole. One account says it concerns itself explicitly with what an organization does internally to bring about results for the people it serves.[^kramer-2022] For the process, this page uses the website of the practitioners' handbook This is Service Design Doing and a master's thesis that cites the book; we did not read the book itself.

## At a glance

![A customer's task in four steps runs through front-stage channels and back-stage work below a line of visibility. Underneath are research, ideation, prototyping and implementation, with dashed arcs from ideation and prototyping back to earlier activities and a hand-over before implementation](service-design.svg)

The upper part is an example of our own in the manner of a service blueprint: a line of visibility divides the front stage, which the customer meets, from the back stage that supports it.[^magyari-2023] The lower part lists four core activities that a thesis takes from the handbook: research, ideation, prototyping and implementation.[^sanden-2020] Their left-to-right order is not a single pass. A 2022 paper says, citing others, that service design has been acknowledged to be nonlinear, though many representations show a linear sequence.[^kramer-2022] The thesis itself ran research and ideation at the same time.[^sanden-2020]

**Our reading:** the dashed arcs show possible returns, and which activities they join is our choice. The hand-over applies when designers work from outside. A Glasgow School of Art case says service designers hand over a proposition and hope the client can implement it.[^bailey-2010]

People report using service design in a health system and in projects for a public body.[^lin-2011][^bailey-2010] **Our reading:** records that follow this handbook's process are thin.

## Words used here

| Word | What it means here |
|---|---|
| Service blueprint | A drawing that sets what the user experiences beside the supporting processes the user does not see.[^magyari-2023] |
| Front stage | The part of the service that the customer meets.[^magyari-2023] |
| Back stage | The part that supports the front stage, behind the line of visibility.[^magyari-2023] **Our reading:** a software reader may hear "back end", but this includes what staff do. |
| Journey map | **Our reading:** a map of the steps a person goes through in a task, in order. A blueprint adds the work behind those steps. |
| Implementation | One of the four core activities: carrying out the design suggestions.[^sanden-2020] **Our reading:** it is more than writing code. |

## Where it comes from

One account says service design has been a practice and research topic since the 1970s, when scholars looked for ways to run service systems more efficiently. It names work by Hollins and Hollins (1991) and by Voss (1992) among the earliest efforts to establish it as an academic discipline.[^kramer-2022] This page gives 1991.

One of its tools is older than that academic start. A 2023 paper dates service blueprinting to marketing in the early 1980s, citing G. Lynn Shostack's 1982 paper, and says it became a staple of service design.[^magyari-2023] The same paper lists Shostack's 1984 article "Designing Services That Deliver" among blueprint formats that separate front stage from back stage.[^magyari-2023] We did not read that article.

This is Service Design Doing, by Marc Stickdorn, Markus Hormess, Adam Lawrence and Jakob Schneider, is a later handbook. Its website counts 12 chapters, 33 case studies and 54 methods published online.[^tisdd-home] The method library covers research, ideation, prototyping and facilitation. It says it holds only building blocks, and sends readers to the book for how to assemble and manage a process.[^tisdd-methods]

## What it solves

- **Guessing what customers go through.** The handbook's journey-mapping method asks for participants with solid knowledge of the experience, such as real customers, frontline staff or both, and lists research data as input.[^tisdd-journey]
- **Screens designed apart from the work behind them.** A blueprint sets what the user experiences beside the supporting processes the user does not see.[^magyari-2023] In their own design project for an AI note-taking tool, the authors found that building a blueprint helped the user-experience designer and the machine-learning engineers work together. Their conclusions are exploratory.[^magyari-2023]
- **Our reading:** it gives a name to work that falls between departments. GOV.UK's Service Standard, without citing the handbook, asks teams to solve a whole problem for users with other teams and organizations where necessary.[^govuk-whole-problem]

## What it does not solve

- **Getting the design into operation.** A Glasgow School of Art author, writing on two years of the school's projects for Skills Development Scotland, says many factors inside an organization can hinder implementation. The case says obstacles can come from staff who are reluctant, managers who hold back, and pressure from politics and the media, and that design can help work around them.[^bailey-2010]
- **Winning over the people who deliver the service.** Kaiser Permanente's design team co-developed a change to nurses' shift handover, and its first roll-outs met resistance from staff, including those less involved in the design.[^lin-2011]
- **Our reading:** the method library offers activities, and by its own account no plan for running them; it sends readers to the book for that.[^tisdd-methods] We did not read the book, so look there or elsewhere for staffing, budget and dates.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Nobody yet knows what the service should be | fits | **Our reading:** research is one of the four core activities a thesis takes from the handbook, so the team can start without a solution.[^sanden-2020] |
| The team has no access to customers or frontline staff and no research | strains | The handbook warns that maps by people with only superficial or abstract knowledge are often very biased.[^tisdd-journey] |
| The task crosses several organizations | strains | **Our reading:** each plans and funds its own part, so someone must have the standing to agree changes. |
| Staff who deliver the service did not help design it | strains | In one health system, staff who had been less involved, or not at all, quickly criticized the ideas.[^lin-2011] |

## Strengths and weaknesses

- **Our reading:** the work behind the interface is part of the brief. One account gives this as the difference from human-centered design.[^kramer-2022]
- In the AI note-taking project, the authors kept the basic structure of the service blueprint and added elements such as storyboards.[^magyari-2023]
- **Our reading:** do not count on it to change the wider system. A systematic review of service design in healthcare kept 47 studies, and its abstract reports that only 23 of them, 49%, had the character of changing the health system.[^vaz-2024]
- **Our reading:** the name is loose. Two teams that both say "service design" may share tools and little else, so ask which activities a proposal includes and whether implementation is one.
- **Our reading:** evidence about how the handbook's process performs is thin. The thesis cited here took its four activities as a template and left out implementation.[^sanden-2020] None of the sources on this page compares the process with another way of working.
- **Our reading:** a strength is that what the customer goes through and the work behind it sit in one picture, so a gap between departments can be seen and given to someone.

## How it goes wrong

- **A map drawn from the office.** The handbook warns that a map can look convincing and still be very biased. Its example is an IT team with no prior qualitative research and no deep knowledge of customers' daily lives, whose map tends to show an idealized process instead of what customers go through.[^tisdd-journey] Check where each step on the map came from.
- **Treating roll-out as training.** Kaiser Permanente's team first focused on know-how and compliance, and met resistance. In a fourth unit, a three-week "soft start" let staff discuss, try and adjust the design before it went live. At seven months, that unit reached 100% on two key handover behaviors, against 76% and 60% with the first approach. The authors call this a very preliminary finding from a single case. Short-term results were somewhat similar, and the soft start took substantially more effort, which they did not record.[^lin-2011]
- **Our reading:** the project ends at the concept. Watch for a final presentation with no named owner for each back-stage change.

## How to adopt it

**Our reading:** these six steps are one way to run the work on a single customer task.

1. Pick one task a customer completes, such as renewing a permit, and name who can change each part of it.
2. Research it with the customers and frontline staff before drawing anything.
3. Map the steps the customer takes, then add the front stage, the back stage and the line between them.
4. Devise several changes, and rehearse or mock up the ones worth trying. Go back to research when a trial raises a new question.
5. Before the design work ends, agree who implements each change and involve the staff who will deliver it.
6. Check the live service again after some months.

## How it relates

[Design thinking](design-thinking.md) is easy to confuse with it: the handbook's site itself puts "Thinking" in brackets after "Service Design".[^tisdd-home] This page treats service design as the field whose object is a service and the organization behind it.

[Experience-Based Co-Design](experience-based-co-design.md) has its own page in this catalog. The abstract of one review of service design in healthcare names difficulties in applying it among the challenges that projects faced.[^vaz-2024]

## What changes with AI

The handbook's website says a second edition is in preparation, with new chapters and sections that include "Service Design and AI". The authors plan to invite contributors to review chapters from January 2027.[^tisdd-home] The page names the topics and does not publish their text.

A 2023 case study used a service blueprint to design an AI tool that drafts clinical notes, and the authors report that it helped bring AI into view as part of the service. The project stopped at the concept stage, and the authors urge caution about projecting its success or failure in real use.[^magyari-2023]

GOV.UK's Service Standard says to design around users' needs and not around technologies, and names generative AI among them.[^govuk-whole-problem]

**Our reading:** a model can draft a journey map in minutes without having met a customer. Mark each step with its source, and treat unmarked steps as assumptions to check.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^tisdd-home]: Marc Stickdorn, Markus Hormess, Adam Lawrence, Jakob Schneider (n.d.). [This is Service Design Doing (website of the book)](https://www.thisisservicedesigndoing.com/). Primary source, accessed 2026-12-27.

[^tisdd-methods]: Marc Stickdorn, Markus Hormess, Adam Lawrence, Jakob Schneider (n.d.). [#TiSDD Method Library](https://www.thisisservicedesigndoing.com/methods). Primary source, accessed 2026-12-27.

[^tisdd-journey]: Marc Stickdorn, Markus Hormess, Adam Lawrence, Jakob Schneider (n.d.). [#TiSDD Method: Co-creating journey maps](https://www.thisisservicedesigndoing.com/methods/journey-mapping). Primary source, accessed 2026-12-27.

[^govuk-whole-problem]: Government Digital Service (2026). [Service Standard point 2: Solve a whole problem for users (GOV.UK Service Manual)](https://www.gov.uk/service-manual/service-standard/point-2-solve-a-whole-problem). Commentary, accessed 2026-12-27.

[^kramer-2022]: Julia Kramer, Vivek Rao, Alice Agogino (2022). [Designing for Cervical Cancer Screening in Rural Nicaragua: A Case Study in the Informal Emergence of Complex Human-Centered Service Design](https://www.ijdesign.org/index.php/IJDesign/article/view/4154/994). Field study or report, accessed 2026-12-27.

[^magyari-2023]: Reka Magyari, Fernando Secomandi (2023). [Service Blueprinting for Better Collaboration in Human-Centric AI: The Design of a Digital Scribe for Orthopedic Consultations](https://www.ijdesign.org/index.php/IJDesign/article/view/4911/1048). Field study or report, accessed 2026-12-27.

[^lin-2011]: Mike Lin, Bobby Hughes, Mary Katica, Christi Dining-Zuber, Paul Plsek (2011). [Service Design and Change of Systems: Human-Centered Approaches to Implementing and Spreading Service Design](https://www.ijdesign.org/index.php/IJDesign/article/view/928/348). Field study or report, accessed 2026-12-27.

[^sanden-2020]: Pernilla Sandén, Jeff Pertot (2020). [Autonomous cleaning robot as a service (master's thesis, Linköping University)](https://www.diva-portal.org/smash/get/diva2:1444501/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^bailey-2010]: Stuart G. Bailey (2010). [Case: Innovating implementation and design of services within the public sector (ServDes 2010)](https://radar.gsa.ac.uk/84/1/Implementing_Service_Design_in_Public_Sector_ServDes_Case-SBailey(final).pdf). Field study or report, accessed 2026-12-27.

[^vaz-2024]: Noe Vaz, Cláudia Affonso Silva Araujo (2024). [Service design for the transformation of healthcare systems: A systematic review of literature (abstract, as registered with Crossref)](https://api.crossref.org/works/10.1177/09514848231194846). Field study or report, accessed 2026-12-27.
