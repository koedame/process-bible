# Service Design

`service-design` · framework · Deciding what to build · also called Service design thinking

A field of practice that researches, devises, prototypes and implements a whole service, both what customers meet and what the organization does behind it.

* This page as Markdown: https://process-bible.koeda.me/processes/service-design.md
* Origin: Several authors, 1991
* Starter kit: [Start service design on one customer task](../kits/service-design.md)
* With AI (changed): The authors of This is Service Design Doing are preparing a second edition with new writing on service design and AI.[^tisdd-home]

## Words used here

| Word | What it means here |
|---|---|
| Service blueprint | A drawing that sets what the user experiences beside the supporting processes the user does not see.[^magyari-2023] |
| Front stage | The part of the service that the customer meets.[^magyari-2023] |
| Back stage | The part that supports the front stage, behind the line of visibility.[^magyari-2023] **Our reading:** a software reader may hear "back end", but this includes what staff do. |
| Journey map | **Our reading:** a map of the steps a person goes through in a task, in order. A blueprint adds the work behind those steps. |
| Implementation | One of the four core activities: carrying out the design suggestions.[^sanden-2020] **Our reading:** it is more than writing code. |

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

## How to adopt it

**Our reading:** these six steps are one way to run the work on a single customer task.

1. Pick one task a customer completes, such as renewing a permit, and name who can change each part of it.
2. Research it with the customers and frontline staff before drawing anything.
3. Map the steps the customer takes, then add the front stage, the back stage and the line between them.
4. Devise several changes, and rehearse or mock up the ones worth trying. Go back to research when a trial raises a new question.
5. Before the design work ends, agree who implements each change and involve the staff who will deliver it.
6. Check the live service again after some months.

## How it goes wrong

- **A map drawn from the office.** The handbook warns that a map can look convincing and still be very biased. Its example is an IT team with no prior qualitative research and no deep knowledge of customers' daily lives, whose map tends to show an idealized process instead of what customers go through.[^tisdd-journey] Check where each step on the map came from.
- **Treating roll-out as training.** Kaiser Permanente's team first focused on know-how and compliance, and met resistance. In a fourth unit, a three-week "soft start" let staff discuss, try and adjust the design before it went live. At seven months, that unit reached 100% on two key handover behaviors, against 76% and 60% with the first approach. The authors call this a very preliminary finding from a single case. Short-term results were somewhat similar, and the soft start took substantially more effort, which they did not record.[^lin-2011]
- **Our reading:** the project ends at the concept. Watch for a final presentation with no named owner for each back-stage change.

## Problems it addresses

* `user-needs-unknown`: Its research and journey maps are meant to record what customers go through, which a team's own picture of it can miss. (the proposer's own material)[^tisdd-journey]
* `fragmented-service`: **Our reading:** It takes the whole service as the thing to design, across channels and the work behind them.

## Problems it is named as not solving

* `usability-problems-stay`: **Our reading:** A team can hand over a design that names usability fixes and still not see them made, when factors inside the organization that has to implement it get in the way.

## The rows the chooser weighs

* Fits `requirements=unknown`: **Our reading:** Research is one of its core activities, so the team need not know the solution at the start.
* Strains `team-count=many`: **Our reading:** One customer task can cross units and organizations that each plan their own work.
* Strains `customer-access=milestones-only`: The handbook's method warns that maps by people with only superficial or abstract knowledge of the experience are often very biased. (the proposer's own material)[^tisdd-journey]

## Relations

* this confused-with [Design Thinking (d.school five modes)](design-thinking.md): The website of This is Service Design Doing heads one section "Service Design (Thinking), applied".
* this used-with [Experience-Based Co-Design](experience-based-co-design.md): The abstract of a review of service design in healthcare names applying experience-based co-design among the challenges projects faced.
* [GOV.UK Agile Delivery Phases](gov-uk-agile-delivery-phases.md) used-with this: Ontario's Service design playbook follows discovery, alpha, beta and live as its digital service design lifecycle.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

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

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
