---
type: Process
title: Contextual Design
description: A team design method that starts by interviewing people while they work, merges what it saw into models, and tests mock-ups of the redesign back with them.
x-pb-id: contextual-design
x-pb-kind: framework
x-pb-layer: deciding-what
x-pb-origin:
  by: [Karen Holtzblatt, Hugh Beyer]
  year: 1988
  source: book
x-pb-relations:
  - to: participatory-design
    type: confused-with
    note: Both involve users, but a 2008 dissertation says Contextual Design observes their work instead of assuming they can contribute that knowledge as co-designers.
  - to: extreme-programming
    type: used-with
    note: InContext says its Rapid Contextual Design handbook addresses how to fit the method into processes such as XP.
  - to: rational-unified-process
    type: used-with
    note: InContext says its Rapid Contextual Design handbook addresses how to fit the method into processes such as RUP.
x-pb-solves:
  - problem: user-needs-unknown
    how: It works from a large body of field data to understand what users need, what they do and mean to do, and the processes they follow.
    evidence: origin
    source: incontext
  - problem: requirements-unstatable
    how: The contents of its 2016 book say you cannot just ask for design data, and include paper prototypes tested in interviews.
    evidence: origin
    source: book
  - problem: building-unwanted-things
    how: Interviewed practitioners reported that on several projects field work showed much less need for the technology than clients had hoped.
    evidence: field
    source: notess-2008
x-pb-does-not-solve:
  - problem: scope-priority-fights
    how: Interviewed practitioners largely said it had exposed conflicts between user needs and the sponsor's objectives and had not helped resolve them.
    evidence: field
    source: notess-2008
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: InContext says it uses the method to define new product concepts.
    evidence: origin
    source: incontext
  - when: { requirements: unknown }
    effect: fits
    why: The first steps find out how people work before anyone specifies a system.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: The method needs visits to people at work, both to gather data and to test mock-ups.
    evidence: reading
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: What the team sees in the field may contradict a scope already agreed.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The publisher's description and contents of the 2016 edition mention no AI step.
  source: book
x-pb-sources:
  - key: book
    title: "Contextual Design: Design for Life, 2nd edition (publisher's description and table of contents)"
    author: [Karen Holtzblatt, Hugh Beyer]
    year: 2016
    url: https://shop.elsevier.com/books/contextual-design/holtzblatt/978-0-12-800894-2
    kind: primary
    accessed: 2026-12-27
  - key: incontext
    title: About InContext
    author: InContext Design
    year: n.d.
    url: https://www.incontextdesign.com/about-incontext/
    kind: primary
    accessed: 2026-12-27
  - key: rapid
    title: Rapid Contextual Design (InContext's description of the handbook)
    author: InContext Design
    year: n.d.
    url: https://www.incontextdesign.com/rapid-contextual-design/
    kind: primary
    accessed: 2026-12-27
  - key: notess-2008
    title: "An Assessment of Contextual Design and Its Applicability to the Design of Educational Technologies (doctoral dissertation, Indiana University)"
    author: Mark Notess
    year: 2008
    url: https://scholarworks.iu.edu/iuswrrest/api/core/bitstreams/32f19e10-0e58-4b0e-841d-07f0c89fb87e/content
    kind: field
    accessed: 2026-12-27
  - key: ho-2013
    title: Needs and workflow assessment prior to implementation of a digital pathology infrastructure for the US Air Force Medical Service (Journal of Pathology Informatics, abstract)
    author: [Jonhan Ho, Orly Aridor, David W. Glinski, et al.]
    year: 2013
    url: https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=PMCID:PMC3869953&format=json&resultType=core
    kind: field
    accessed: 2026-12-27
  - key: jansson-2015
    title: "Development of an ERP Requirements Specification Method by Applying Rapid Contextual Design (master's thesis, Uppsala University)"
    author: [Johan Jansson, Fredrik Jonsson]
    year: 2015
    url: https://www.diva-portal.org/smash/get/diva2:827233/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
  - key: koort-2021
    title: "Room for More of Us? Important Design Features for Informed Decision-Making in BIM-enabled Facility Management (master's thesis, Uppsala University)"
    author: Hannes Koort
    year: 2021
    url: https://www.diva-portal.org/smash/get/diva2:1573114/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
x-pb-kit: contextual-design
x-pb-reviewed: 2026-12-27
---
Contextual Design is Karen Holtzblatt and Hugh Beyer's method for designing products and systems from field data about people's needs, tasks, intents and processes.[^incontext] A team interviews people while they work, merges what it saw, redesigns the work and tests mock-ups with them.[^notess-2008]

## At a glance

![Three lines of user work merge into one, climb to a redesign, and descend again to mock-ups tested with users, with a dashed arc back](contextual-design.svg)

Time runs from left to right, and height shows how far the team has moved from one person's actual work. It interviews people at work and models each visit, then consolidates the models into patterns across users. The redesign is the high point. Storyboards, a User Environment Design and mock-ups bring it back down to a person doing a task. What the tests show can change the mock-up, the design or the models. These are the six steps of the version published in 1998, as a 2008 dissertation summarizes them.[^notess-2008]

The same dissertation, reviewing the literature in 2008, found evaluations of the method somewhat scarce.[^notess-2008]

## Words used here

| Word | What it means here |
|---|---|
| Contextual inquiry | The field interview the method starts from: watching and questioning a person who is doing real work.[^notess-2008] |
| Work modeling | The team walks through each visit and draws flow, sequence, cultural, physical and artifact models.[^notess-2008] |
| Consolidation | Combining the models across users and grouping the notes from the visits, so that patterns show.[^notess-2008] |
| Affinity diagram | The grouping of notes from all the visits.[^notess-2008] |
| User Environment Design | A floor plan of the system's places, their functions and the links between them.[^notess-2008] **Our reading:** it is neither a screen layout nor a software architecture. |

## Where it comes from

The publisher's description says "Contextual design was first invented in 1988 to drive a deep understanding of the user into the design process".[^book] A dissertation places its beginnings at Digital Equipment Corporation in the late 1980s, growing out of contextual inquiry, the field interview that Holtzblatt and Jones devised.[^notess-2008] Holtzblatt and Beyer founded InContext in 1992.[^incontext] Their first book on the whole method appeared in 1998.[^notess-2008]

The 1998 version has six steps:[^notess-2008]

1. Contextual inquiry: watch and question a person doing real work, usually for only 2 or 3 hours.
2. Work modeling: the team walks through each visit and draws flow, sequence, cultural, physical and artifact models.
3. Consolidation: combine the models across users, and group the notes in an affinity diagram.
4. Work redesign: envision better ways of working and draw one or more as storyboards.
5. User Environment Design: a floor plan of the system's places, their functions and the links between them.
6. Paper mock-ups, tested and revised with users in their own context.

The second edition of 2016 keeps the classic techniques and adds new ones needed to "design for life", because handheld devices, especially smartphones, changed how technology fits into people's lives.[^book] The publisher's page names seven "Cool Concepts", experience models such as Day-in-the-Life and Identity, and interaction patterns.[^book]

## What it solves

- **Guessing how people work.** InContext, the authors' firm, says the method builds its understanding of users on a large amount of field data, so that products meet both users' and the business's needs.[^incontext]
- **Separate readings of the same user.** In a survey of people who had learned or used it, the benefit mentioned most was a deep, real understanding of users, tasks and contexts (52 mentions).[^notess-2008] A shared understanding on the team and among stakeholders had 11.[^notess-2008]
- **Building what is not needed.** Interviewed practitioners said that on several projects the field work showed much less need for the technology than clients had hoped.[^notess-2008]

The survey drew 106 responses in January 2008, recruited by email and mailing lists.[^notess-2008] Of those 106, 88 described a benefit and 86 a limitation.[^notess-2008] These are practitioners' own judgments, with no comparison against another method.

The dissertation's author has ties to the method. He writes that his own experience with it was positive, and that at Hewlett-Packard, where he started using it, "we hired InContext Enterprises to train us on CD".[^notess-2008] He also thanks Holtzblatt for expert critique in connection with an earlier chapter.[^notess-2008]

## What it does not solve

- **Arguments between user needs and the sponsor's goals.** Of 16 interviewees, 9 said it had exposed such conflicts and 2 said not. Asked whether it helped resolve them, 1 said yes and 7 said no.[^notess-2008]
- **Business analysis.** Three survey comments said it does not adequately cover processes such as competitive analysis or business prioritization, or use what the organization already knows about customers.[^notess-2008]
- **Software architecture.** The dissertation says the User Environment Design represents the functionality users see, and is not a complete system design from a programmer's perspective.[^notess-2008] The 2016 contents also list release planning and implementation, which we did not read.[^book]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new product concept is wanted | fits | InContext says it uses the method to define such concepts.[^incontext] |
| Nobody knows yet how the work is done | fits | **Our reading:** the first steps find that out before anyone specifies a system. |
| A tight timeline on a tactical project | strains | **Our reading:** the full method is slow here. InContext's page describes a handbook on adapting it to such projects as Rapid Contextual Design.[^rapid] |
| One person has to do it all | strains | In a master's thesis done largely alone, the author did not deem a truly team-based effort practically feasible, and describes limits and adaptations to the method.[^koort-2021] |
| Users can be visited only at milestones | strains | **Our reading:** both the data and the mock-up tests come from visits. |

## Strengths and weaknesses

- Comments described the interview data as "real", "actual", "solid" and "first-hand" (52 in the survey).[^notess-2008] Every respondent answered about this one method, so the survey does not show that its data beats data gathered another way.
- A needs assessment for the US Air Force Medical Service used contextual inquiry, an affinity diagram and work models before a planned move to digital pathology.[^ho-2013] Its team interviewed 24 people for about 90 minutes each and recorded over 1,200 notes.[^ho-2013] The abstract reports no comparison with another method.
- **Weakness:** cost. Time and resource intensiveness was the limitation survey respondents mentioned most (42 mentions). Finding and arranging interviews (14), needed expertise (11) and selling the process (10) followed.[^notess-2008]
- **Weakness:** few use all of it. The dissertation concludes that "because of its resource requirements and other limitations, the method is rarely used in full or exclusively".[^notess-2008] Asked about their most recent project, 83 respondents answered: 92% had used contextual inquiry and 19% User Environment Design.[^notess-2008]

Respondents disagreed on rigidity: about as many called the method flexible and adaptable as called it too rigid.[^notess-2008]

## How it goes wrong

- **Findings stay with the people who did the visits.** Notess reports that Cusumano and Selby, in 1995, describing early experiences at Microsoft, reported one program manager's view that it was time-consuming, sometimes ambiguous and poor at communicating findings beyond the core researchers.[^notess-2008] **Our reading:** the sign is a model that only its authors can explain.
- **Conflicts surface and stay open.** One interviewee said the discussion that resolves them has to involve management in some way.[^notess-2008]
- **Our reading:** the team models and consolidates for weeks and never tests a mock-up. Then the redesign is still the team's guess, and the sign is that no user has seen it.
- **Our reading:** the team interviews people about their work in a meeting room. The answers are opinions and memories, not the observation the method is built on.

## How to adopt it

In one Uppsala thesis, two students used a cut-down form, Rapid Contextual Design, to write requirements for a construction firm choosing a packaged ERP system.[^jansson-2015] They left out sequence models, storyboards and paper mock-ups.[^jansson-2015] The authors report that the requirements proved valuable in choosing between vendors' systems, and that one case cannot be generalized to all small and medium-sized firms.[^jansson-2015]

**Our reading:** a team designing something new should keep the mock-ups, and could start like this.

1. Pick one kind of user and one task, and ask to sit with a few people while they do it.
2. Interpret each visit with someone else soon afterwards, writing one note per observation.
3. Group the notes from all visits into an affinity diagram, and write down the steps where people get stuck.
4. Invite the people who will build and pay for the product to read the wall and add ideas.
5. Sketch one redesign on paper, take it back to users, and have them replay recent work with it.
6. Before the first visit, agree who decides when what users need conflicts with what the sponsor wants.

**Our reading:** this is smaller than the full method. Add the other models when the notes cannot explain what you saw.

## How it relates

[Participatory design](participatory-design.md) also brings users in. A 2008 dissertation separates the two on what users can tell: Contextual Design assumes users cannot reliably tell designers about their work, so it observes them.[^notess-2008] InContext's handbook on the rapid form covers fitting it into [Extreme Programming](extreme-programming.md) and the [Rational Unified Process](rational-unified-process.md).[^rapid] It also covers using the field data to create personas.[^rapid]

## What changes with AI

The publisher's description and contents of the 2016 edition, and InContext's About and Rapid Contextual Design pages, mention no AI step.[^book][^incontext][^rapid] We did not read the book itself.

**Our reading:** a tool that transcribes visits and groups notes can shorten the work that survey respondents found costly. It can also take away the interpretation session, where the team comes to understand the user together, so keep people in it and check groups against the notes. Asking a model to describe a typical user does not replace a visit. Put each mock-up in front of someone who does the task.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^book]: Karen Holtzblatt, Hugh Beyer (2016). [Contextual Design: Design for Life, 2nd edition (publisher's description and table of contents)](https://shop.elsevier.com/books/contextual-design/holtzblatt/978-0-12-800894-2). Primary source, accessed 2026-12-27.

[^incontext]: InContext Design (n.d.). [About InContext](https://www.incontextdesign.com/about-incontext/). Primary source, accessed 2026-12-27.

[^rapid]: InContext Design (n.d.). [Rapid Contextual Design (InContext's description of the handbook)](https://www.incontextdesign.com/rapid-contextual-design/). Primary source, accessed 2026-12-27.

[^notess-2008]: Mark Notess (2008). [An Assessment of Contextual Design and Its Applicability to the Design of Educational Technologies (doctoral dissertation, Indiana University)](https://scholarworks.iu.edu/iuswrrest/api/core/bitstreams/32f19e10-0e58-4b0e-841d-07f0c89fb87e/content). Field study or report, accessed 2026-12-27.

[^ho-2013]: Jonhan Ho, Orly Aridor, David W. Glinski, et al (2013). [Needs and workflow assessment prior to implementation of a digital pathology infrastructure for the US Air Force Medical Service (Journal of Pathology Informatics, abstract)](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=PMCID:PMC3869953&format=json&resultType=core). Field study or report, accessed 2026-12-27.

[^jansson-2015]: Johan Jansson, Fredrik Jonsson (2015). [Development of an ERP Requirements Specification Method by Applying Rapid Contextual Design (master's thesis, Uppsala University)](https://www.diva-portal.org/smash/get/diva2:827233/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^koort-2021]: Hannes Koort (2021). [Room for More of Us? Important Design Features for Informed Decision-Making in BIM-enabled Facility Management (master's thesis, Uppsala University)](https://www.diva-portal.org/smash/get/diva2:1573114/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.
