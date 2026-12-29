# EventStorming

`eventstorming` · practice · Deciding what to build · also called Event Storming

A family of workshops in which people who know a business and people with questions lay out what happens in it as events on a timeline.

* This page as Markdown: https://process-bible.koeda.me/processes/eventstorming.md
* Origin: Alberto Brandolini, 2013
* Starter kit: [Start with a Big Picture EventStorming](../kits/eventstorming.md)
* With AI (re-evaluated): A four-day course taught by Brandolini uses Big Picture EventStorming on its first day and moves on to AI-assisted implementation.[^ai-course]

## Words used here

| Word | What it means here |
|---|---|
| Domain | The business area being explored, often a complex one.[^official] |
| Domain event | Something that happened in the business, written on a sticky note and placed on a timeline.[^blog-2013] **Our reading:** it is not an event in the sense of a user interface or a message queue. |
| Hot spot | A magenta note that marks friction, such as a doubt or a conflict.[^official] **Our reading:** programmers also use "hot spot" for slow or often changed code. |
| Bounded context | **Our reading:** a part of the software where one model, with its own terms, applies. The official description names extracting bounded contexts as follow-up work from a Big Picture workshop.[^official] |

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

## How to adopt it

**Our reading:** start with one business flow and the Big Picture steps. The EventStorming site also offers free starter kits, requested through a form, for a practice run of about 90 minutes.[^resources]

1. State the goal as specifically as you can, ideally in the invitation. Orders placed through the webshop, end to end, is a tighter goal than order processing in general.[^agrawal-2025]
2. Invite people with questions and people with answers.[^official]
3. Cover a long wall with paper, 10 to 12 meters for most business lines, and supply plenty of notes and markers.[^official]
4. Ask for events in the past tense, such as "Ticket Sold", and let everyone write at once.[^sample]
5. Enforce the timeline, mark hot spots, add people and systems, then have someone tell the story aloud.[^official]
6. Vote on the trouble spots with arrows.[^official] **Our reading:** name who takes the chosen one.
7. Photograph the wall.[^sample] **Our reading:** write down the decision and the open questions.

## How it goes wrong

- **The old system gets modeled.** At Michelin, people used to a central process engine tended to storm from its point of view. Olivier Jauze, who wrote the account, had to keep reminding them to describe the business, not the engine's inbound and outbound flows.[^michelin-2021]
- **Engineers fill the room.** One practitioner reports that engineer-heavy sessions can drift into technical detail too soon. The same author prefers three business participants for each engineer.[^agrawal-2025]
- **Talk replaces writing.** In the first of three internal workshops at Procurios, people who found a problem in invoicing wanted to keep discussing and solve it, and were reluctant to go back to the wall. The facilitator did not see this as a huge issue, since the group still learned something, but thought it might learn more by returning to writing.[^lijten-2016]
- **The start stalls.** In the second workshop, people took about 25 minutes to start collaborating, and many processes stayed unfinished or were discussed only much later. The facilitator thought they had needed a bit more instruction.[^lijten-2016]
- **The facilitator takes over.** In the third, the same facilitator found that once they got too involved, everyone else's involvement dropped.[^lijten-2016]
- **Big Picture moves online.** In a 2020 post, Brandolini set out the view he held before the pandemic: parallel conversations and body language are lost, and a bad remote session may harm the chance of running an in-person one later. He added that a few of those points no longer hold.[^remote-2020]

## Problems it addresses

* `domain-not-shared`: Its Big Picture format brings experts together to build one narrative of a whole business line on a shared wall. (the proposer's own material)[^official]
* `requirements-misread`: The proposer's 2013 article suggests writing an acceptance test during the workshop when discussion turns to corner cases or ambiguous scenarios. (the proposer's own material)[^blog-2013]

## Problems it is named as not solving

* `dates-slip`: **Our reading:** The listed workshop steps include no estimate or schedule, though the official description says variations of the formats can build roadmaps and plans.
* `decisions-forgotten`: **Our reading:** A wall of sticky notes keeps little of the discussion that shaped it unless someone writes that down.

## The rows the chooser weighs

* Fits `requirements=unknown`: Big Picture can start a software project by exploring a scope that is still hypothetical. (the proposer's own material)[^official]
* Fits `team-count=several`: Big Picture can explore how business lines share or compete for resources or processes. (the proposer's own material)[^official]
* Strains `work-type=ongoing-product`: One practitioner says a session might not be worth it when extending an existing product's features within a well understood business process. (a study or report)[^agrawal-2025]
* Strains `customer-access=milestones-only`: **Our reading:** If the people who know the domain sit with a customer you rarely meet, the room has questions and few answers.

## Relations

* this used-with [Impact Mapping](impact-mapping.md): The official description calls Big Picture a possible complement to Impact Mapping, and a Michelin team used both.
* this used-with [Wardley Mapping](wardley-mapping.md): The official description calls Big Picture a possible complement to strategic tools like Wardley Maps.
* this used-with [User Stories](user-stories.md): The official description calls extracting user stories a common Big Picture step at a software project kick-off.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^blog-2013]: Alberto Brandolini (2013). [Introducing Event Storming](https://ziobrando.blogspot.com/2013/11/introducing-event-storming.html). Primary source, accessed 2026-12-27.

[^official]: Avanscoperta (n.d.). [EventStorming (official description on the Avanscoperta site)](https://www.avanscoperta.it/en/eventstorming/). Primary source, accessed 2026-12-27.

[^sample]: Alberto Brandolini (2021). [Introducing EventStorming (free sample of the unfinished book, version of 2021-08-26)](https://leanpub.com/introducing_eventstorming/sample.pdf). Primary source, accessed 2026-12-27.

[^resources]: Avanscoperta (n.d.). [EventStorming resources](https://www.eventstorming.com/resources/). Primary source, accessed 2026-12-27.

[^remote-2020]: Alberto Brandolini (2020). [Remote EventStorming](https://blog.avanscoperta.it/2020/03/26/remote-eventstorming/). Primary source, accessed 2026-12-27.

[^michelin-2021]: Olivier Jauze (2021). [Moving from orchestration to choreography - Part 2](https://blogit.michelin.io/moving-from-orchestration-to-choregraphy-part-2/). Field study or report, accessed 2026-12-27.

[^lijten-2016]: Freek Lijten (2016). [Three eventstorming workshops - a report](https://freek-en-lotte.nl/2016/04/13/Three-eventstorming-workshops-a-report). Field study or report, accessed 2026-12-27.

[^agrawal-2025]: Aman Agrawal (2025). [My Experience Facilitating Big Picture Event Storming Sessions](https://amanagrawal.blog/2025/01/03/my-experience-facilitating-big-picture-event-storming-sessions/). Field study or report, accessed 2026-12-27.

[^ai-course]: Avanscoperta (n.d.). [AI-powered Domain-Driven Design (course description)](https://www.avanscoperta.it/en/training/ai-powered-domain-driven-design/). Primary source, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
