---
type: Process
title: EventStorming
description: A family of workshops in which people who know a business and people with questions lay out what happens in it as events on a timeline.
x-pb-id: eventstorming
x-pb-kind: practice
x-pb-layer: deciding-what
x-pb-aliases: [Event Storming]
x-pb-origin:
  by: [Alberto Brandolini]
  year: 2013
  source: blog-2013
x-pb-relations:
  - to: impact-mapping
    type: used-with
    note: The official description calls Big Picture a possible complement to Impact Mapping, and a Michelin team used both.
  - to: wardley-mapping
    type: used-with
    note: The official description calls Big Picture a possible complement to strategic tools like Wardley Maps.
  - to: user-stories
    type: used-with
    note: The official description calls extracting user stories a common Big Picture step at a software project kick-off.
x-pb-solves:
  - problem: domain-not-shared
    how: Its Big Picture format brings experts together to build one narrative of a whole business line on a shared wall.
    evidence: origin
    source: official
  - problem: requirements-misread
    how: The proposer's 2013 article suggests writing an acceptance test during the workshop when discussion turns to corner cases or ambiguous scenarios.
    evidence: origin
    source: blog-2013
x-pb-does-not-solve:
  - problem: dates-slip
    how: The listed workshop steps include no estimate or schedule, though the official description says variations of the formats can build roadmaps and plans.
    evidence: reading
  - problem: decisions-forgotten
    how: A wall of sticky notes keeps little of the discussion that shaped it unless someone writes that down.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: Big Picture can start a software project by exploring a scope that is still hypothetical.
    evidence: origin
    source: official
  - when: { team-count: several }
    effect: fits
    why: Big Picture can explore how business lines share or compete for resources or processes.
    evidence: origin
    source: official
  - when: { work-type: ongoing-product }
    effect: strains
    why: One practitioner says a session might not be worth it when extending an existing product's features within a well understood business process.
    evidence: field
    source: agrawal-2025
  - when: { customer-access: milestones-only }
    effect: strains
    why: If the people who know the domain sit with a customer you rarely meet, the room has questions and few answers.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A four-day course taught by Brandolini uses Big Picture EventStorming on its first day and moves on to AI-assisted implementation.
  source: ai-course
x-pb-sources:
  - key: blog-2013
    title: Introducing Event Storming
    author: Alberto Brandolini
    year: 2013
    url: https://ziobrando.blogspot.com/2013/11/introducing-event-storming.html
    kind: primary
    accessed: 2026-12-27
  - key: official
    title: EventStorming (official description on the Avanscoperta site)
    author: Avanscoperta
    year: n.d.
    url: https://www.avanscoperta.it/en/eventstorming/
    kind: primary
    accessed: 2026-12-27
  - key: sample
    title: "Introducing EventStorming (free sample of the unfinished book, version of 2021-08-26)"
    author: Alberto Brandolini
    year: 2021
    url: https://leanpub.com/introducing_eventstorming/sample.pdf
    kind: primary
    accessed: 2026-12-27
  - key: resources
    title: EventStorming resources
    author: Avanscoperta
    year: n.d.
    url: https://www.eventstorming.com/resources/
    kind: primary
    accessed: 2026-12-27
  - key: remote-2020
    title: Remote EventStorming
    author: Alberto Brandolini
    year: 2020
    url: https://blog.avanscoperta.it/2020/03/26/remote-eventstorming/
    kind: primary
    accessed: 2026-12-27
  - key: michelin-2021
    title: Moving from orchestration to choreography - Part 2
    author: Olivier Jauze
    year: 2021
    url: https://blogit.michelin.io/moving-from-orchestration-to-choregraphy-part-2/
    kind: field
    accessed: 2026-12-27
  - key: lijten-2016
    title: Three eventstorming workshops - a report
    author: Freek Lijten
    year: 2016
    url: https://freek-en-lotte.nl/2016/04/13/Three-eventstorming-workshops-a-report
    kind: field
    accessed: 2026-12-27
  - key: agrawal-2025
    title: My Experience Facilitating Big Picture Event Storming Sessions
    author: Aman Agrawal
    year: 2025
    url: https://amanagrawal.blog/2025/01/03/my-experience-facilitating-big-picture-event-storming-sessions/
    kind: field
    accessed: 2026-12-27
  - key: eisenreich-2026
    title: "Automating Domain-Driven Design: Experience with a Prompting Framework"
    author: [Tobias Eisenreich, Husein Jusic, Stefan Wagner]
    year: 2026
    url: https://arxiv.org/abs/2603.26244
    kind: field
    accessed: 2026-12-27
  - key: ai-course
    title: AI-powered Domain-Driven Design (course description)
    author: Avanscoperta
    year: n.d.
    url: https://www.avanscoperta.it/en/training/ai-powered-domain-driven-design/
    kind: primary
    accessed: 2026-12-27
x-pb-kit: eventstorming
x-pb-reviewed: 2026-12-27
---
EventStorming is a family of collaborative modeling workshops for exploring complex business domains.[^official] Participants write domain events, things that happened in the business, on sticky notes and arrange them along a timeline.[^blog-2013] Alberto Brandolini created it.[^ai-course]

## At a glance

![Six separate partial lines of events merge into one timeline, hot spots mark doubts and conflicts on it, and most voting arrows point to one of them](eventstorming.svg)

The figure follows a Big Picture workshop from left to right. It starts with chaotic exploration, where each participant contributes the events they know. Sorting them into a timeline is usually where the first relevant conversations happen, and magenta hot spots capture the friction.[^official]

People and systems are added next, and then a narrator walks through the whole story in front of the others, who check it.[^official] Arrow voting, an optional step, shows where opinion gathers about what to address.[^official]

## Words used here

| Word | What it means here |
|---|---|
| Domain | The business area being explored, often a complex one.[^official] |
| Domain event | Something that happened in the business, written on a sticky note and placed on a timeline.[^blog-2013] **Our reading:** it is not an event in the sense of a user interface or a message queue. |
| Hot spot | A magenta note that marks friction, such as a doubt or a conflict.[^official] **Our reading:** programmers also use "hot spot" for slow or often changed code. |
| Bounded context | **Our reading:** a part of the software where one model, with its own terms, applies. The official description names extracting bounded contexts as follow-up work from a Big Picture workshop.[^official] |

## Where it comes from

Brandolini's 2013 article says the idea began when he had no time to draw a precise UML diagram. He presented it as an event-based modeling workshop at Italian Agile Day 2012, and found the name EventStorming before summer 2013.[^blog-2013] The official history differs in detail: it ties the first name to Vaughn Vernon's IDDD tour, and the new one to a last-minute change before a talk in Leuven.[^official] It also says the aim was "to draft complex software business processes in an Event-Driven way", with Domain-Driven Design in mind.[^official] Brandolini founded Avanscoperta, the company that publishes that description, the EventStorming site and the course cited below.[^sample][^ai-course][^resources]

The 2013 article describes one format, ideally for six to eight people.[^blog-2013] Its author now warns at the top that the format has evolved and is no longer his favorite.[^blog-2013] The official description has three main formats:[^official]

- **Big Picture** explores an entire business line, usually with 15 to 30 people.
- **Process Modelling** works on one process from end to end, typically with a smaller interdisciplinary team.
- **Software Design** designs software models for that kind of scope, including the boundaries between them.

The book is unfinished. The preface in the free sample says it still has unfinished chapters, and finished ones that looked a little obsolete in pandemic times.[^sample] This page uses that sample, which holds the preface and the chapter of example workshops, and none of the later chapters.

## What it solves

- **Nobody has seen the business end to end.** Big Picture investigates the entire system, with experts, people with questions and key decision-makers in the room.[^official] In one of Brandolini's workshop stories, a participant who had joined two weeks earlier says they finally understand what the company does.[^sample]
- **Not knowing which problem comes first.** In the same story, the facilitator notes warnings next to the events. Asked to prioritize the blockers, participants almost unanimously point to one.[^sample]
- **Words that differ between people.** The Software Design format is a place to test the team's shared language and to challenge the model with real scenarios.[^official] A Michelin team found in its workshop that business staff and IT architects used different terms for the same things.[^michelin-2021]
- **Boundaries in software.** The official description derives bounded contexts from the Big Picture as follow-up work for the technical team.[^official]

## What it does not solve

- **Making the change.** In one of Brandolini's stories, software was first assumed to be the critical part. The solution turned out to be mostly politics: permissions, roles and responsibilities.[^sample]
- **Our reading:** the steps the official description lists give no estimate and no date, so a prioritized blocker still needs planning. The official description says variations of the formats can build roadmaps and plans, without saying how.[^official]
- **Our reading:** it does not test whether the people in the room are right. Events about users or markets nobody there has observed remain guesses. One of the book's stories leaves such assumptions to be challenged by experiments.[^sample]
- **Our reading:** the wall is a weak record. The official description says "the conversations needed to build the shared model are usually the most valuable outcome of the workshop".[^official] Someone who was not there gets the wall without them.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A software project whose scope is still a guess | fits | Big Picture can explore it and speed up requirements gathering.[^official] |
| Business lines that share or compete for resources or processes | fits | The official description says it is common to explore such scenarios.[^official] |
| The start of an agile transformation | fits | It can discover the conflicting perspectives around a shared process.[^official] |
| New features for an existing product, inside a well understood process | strains | One practitioner, who attended Brandolini's 2021 masterclass, says a session might not be worth it.[^agrawal-2025] |
| Domain experts are rarely available | strains | The same practitioner says sessions might be harder to run then.[^agrawal-2025] |
| A distributed group that wants Big Picture online | strains | The EventStorming site says online delivery is not a good fit, and that a massive exploration should usually be held in person. It offers to lead one online for organizations with no alternative.[^resources] |

## Strengths and weaknesses

- Brandolini's 2013 article calls the notation ultra-simple, with no complex UML that might cut participants off.[^blog-2013] This is the proposer's view of his own format.
- **Strength:** a Michelin team rebuilding its order orchestrator, and working remotely, called it the right tool to start with, because business events could describe its processes.[^michelin-2021]
- **Weakness:** it asks for many people at once. For Big Picture, Brandolini wrote in 2020 that some experts are hard to get for a full day.[^remote-2020]
- **Our reading:** the claim in the 2013 article, a "model of a complete business flow in hours instead of weeks", is the proposer's.[^blog-2013] The accounts of use cited here describe single organizations or one practitioner's sessions, and none of them compares the workshop with another way of learning a domain.

## How it goes wrong

- **The old system gets modeled.** At Michelin, people used to a central process engine tended to storm from its point of view. Olivier Jauze, who wrote the account, had to keep reminding them to describe the business, not the engine's inbound and outbound flows.[^michelin-2021]
- **Engineers fill the room.** One practitioner reports that engineer-heavy sessions can drift into technical detail too soon. The same author prefers three business participants for each engineer.[^agrawal-2025]
- **Talk replaces writing.** In the first of three internal workshops at Procurios, people who found a problem in invoicing wanted to keep discussing and solve it, and were reluctant to go back to the wall. The facilitator did not see this as a huge issue, since the group still learned something, but thought it might learn more by returning to writing.[^lijten-2016]
- **The start stalls.** In the second workshop, people took about 25 minutes to start collaborating, and many processes stayed unfinished or were discussed only much later. The facilitator thought they had needed a bit more instruction.[^lijten-2016]
- **The facilitator takes over.** In the third, the same facilitator found that once they got too involved, everyone else's involvement dropped.[^lijten-2016]
- **Big Picture moves online.** In a 2020 post, Brandolini set out the view he held before the pandemic: parallel conversations and body language are lost, and a bad remote session may harm the chance of running an in-person one later. He added that a few of those points no longer hold.[^remote-2020]

## How to adopt it

**Our reading:** start with one business flow and the Big Picture steps. The EventStorming site also offers free starter kits, requested through a form, for a practice run of about 90 minutes.[^resources]

1. State the goal as specifically as you can, ideally in the invitation. Orders placed through the webshop, end to end, is a tighter goal than order processing in general.[^agrawal-2025]
2. Invite people with questions and people with answers.[^official]
3. Cover a long wall with paper, 10 to 12 meters for most business lines, and supply plenty of notes and markers.[^official]
4. Ask for events in the past tense, such as "Ticket Sold", and let everyone write at once.[^sample]
5. Enforce the timeline, mark hot spots, add people and systems, then have someone tell the story aloud.[^official]
6. Vote on the trouble spots with arrows.[^official] **Our reading:** name who takes the chosen one.
7. Photograph the wall.[^sample] **Our reading:** write down the decision and the open questions.

## How it relates

The official description offers Big Picture as a complement to [Impact Mapping](impact-mapping.md) and [Wardley Mapping](wardley-mapping.md), to keep a vision in line with current reality.[^official] A Michelin team used impact mapping in a vision workshop and ran EventStorming right after it.[^michelin-2021] [User Stories](user-stories.md) can be drawn out of the model when a software project starts.[^official]

## What changes with AI

The official description and the free book sample do not mention AI.[^official][^sample]

- A four-day course that Brandolini teaches uses Big Picture EventStorming on its first day, then works on model boundaries, acceptance tests and AI-assisted implementation. Its topics include the pitfalls of building domain models with AI.[^ai-course]
- A 2026 preprint reports a case study at one software company, where one co-author works. One expert ran a prompted, simulated event storming from written requirements with three language models. Experts interviewed about the output agreed that it captured the core business events, and pointed out gaps in edge cases and everyday technical events. The models' questions during the dialog helped surface those gaps. No group workshop took place in this step.[^eisenreich-2026]
- **Our reading:** a model's draft can help a facilitator prepare questions. It cannot replace two experts finding out in the same room that they disagree, which is one source of hot spots.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^blog-2013]: Alberto Brandolini (2013). [Introducing Event Storming](https://ziobrando.blogspot.com/2013/11/introducing-event-storming.html). Primary source, accessed 2026-12-27.

[^official]: Avanscoperta (n.d.). [EventStorming (official description on the Avanscoperta site)](https://www.avanscoperta.it/en/eventstorming/). Primary source, accessed 2026-12-27.

[^sample]: Alberto Brandolini (2021). [Introducing EventStorming (free sample of the unfinished book, version of 2021-08-26)](https://leanpub.com/introducing_eventstorming/sample.pdf). Primary source, accessed 2026-12-27.

[^resources]: Avanscoperta (n.d.). [EventStorming resources](https://www.eventstorming.com/resources/). Primary source, accessed 2026-12-27.

[^remote-2020]: Alberto Brandolini (2020). [Remote EventStorming](https://blog.avanscoperta.it/2020/03/26/remote-eventstorming/). Primary source, accessed 2026-12-27.

[^michelin-2021]: Olivier Jauze (2021). [Moving from orchestration to choreography - Part 2](https://blogit.michelin.io/moving-from-orchestration-to-choregraphy-part-2/). Field study or report, accessed 2026-12-27.

[^lijten-2016]: Freek Lijten (2016). [Three eventstorming workshops - a report](https://freek-en-lotte.nl/2016/04/13/Three-eventstorming-workshops-a-report). Field study or report, accessed 2026-12-27.

[^agrawal-2025]: Aman Agrawal (2025). [My Experience Facilitating Big Picture Event Storming Sessions](https://amanagrawal.blog/2025/01/03/my-experience-facilitating-big-picture-event-storming-sessions/). Field study or report, accessed 2026-12-27.

[^eisenreich-2026]: Tobias Eisenreich, Husein Jusic, Stefan Wagner (2026). [Automating Domain-Driven Design: Experience with a Prompting Framework](https://arxiv.org/abs/2603.26244). Field study or report, accessed 2026-12-27.

[^ai-course]: Avanscoperta (n.d.). [AI-powered Domain-Driven Design (course description)](https://www.avanscoperta.it/en/training/ai-powered-domain-driven-design/). Primary source, accessed 2026-12-27.
