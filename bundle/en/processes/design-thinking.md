---
type: Process
title: Design Thinking (d.school five modes)
description: A human-centred way to work on a design problem through five modes, Empathize, Define, Ideate, Prototype and Test, as Stanford's d.school teaches them.
x-pb-id: design-thinking
x-pb-kind: framework
x-pb-layer: deciding-what
x-pb-aliases: [Stanford design thinking]
x-pb-origin:
  by: [Stanford d.school]
  year: 2010
  source: guide
x-pb-relations:
  - to: scrum
    type: used-with
    note: A 2021 study chapter maps design thinking techniques onto Scrum meetings.
x-pb-solves:
  - problem: user-needs-unknown
    how: Its Empathize mode has the team observe and talk with the people it designs for before it defines the problem.
    evidence: origin
    source: guide
  - problem: prototype-too-slow
    how: Early prototypes are meant to be rough, quick and cheap, and one can be as plain as a wall of notes or a storyboard.
    evidence: origin
    source: guide
  - problem: building-unwanted-things
    how: Users respond to prototypes, and what they say can change both the solution and the problem statement.
    evidence: reading
x-pb-does-not-solve:
  - problem: dates-slip
    how: The process guide gives no way to estimate how long a project takes and no rule for when to stop iterating.
    evidence: reading
  - problem: discovery-stops-at-delivery
    how: The process guide ends its modes at testing prototypes and sets no routine for research once developers are building.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: Authors who combine its double-diamond form with requirements engineering advise running it first when problem and solution are very uncertain.
    evidence: field
    source: hehn
  - when: { work-type: new-product }
    effect: fits
    why: Open problem framing and many candidate ideas have the most room when little has been decided.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: Both Empathize and Test need people to watch, talk to and hand prototypes to.
    evidence: reading
x-pb-ai-era:
  status: re-evaluated
  summary: A d.school lecturer argued in 2025 that generative AI makes experiments cheaper and design mindsets more important.
  source: ai
x-pb-sources:
  - key: guide
    title: "An Introduction to Design Thinking: Process Guide (Hasso Plattner Institute of Design at Stanford, 2010)"
    author: Hasso Plattner Institute of Design at Stanford
    year: 2010
    url: https://web.archive.org/web/20180503194913id_/https://dschool-old.stanford.edu/sandbox/groups/designresources/wiki/36873/attachments/74b3d/ModeGuideBOOTCAMP2010L.pdf
    kind: primary
    accessed: 2026-12-27
  - key: abilities
    title: "Let's Stop Talking About THE Design Process"
    author: Carissa Carter, Stanford d.school
    year: 2016
    url: https://dschool.stanford.edu/stories/lets-stop-talking-about-the-design-process
    kind: primary
    accessed: 2026-12-27
  - key: bootleg
    title: Design Thinking Bootleg (resource page for the 2018 card deck)
    author: Stanford d.school
    year: 2018
    url: https://dschool.stanford.edu/tools/design-thinking-bootleg
    kind: primary
    accessed: 2026-12-27
  - key: ai
    title: "Why AI Makes Design Skills More Valuable Than Ever: Creativity in the Age of AI, Part Two"
    author: Glenn Fajardo, Stanford d.school
    year: 2025
    url: https://dschool.stanford.edu/stories/creativity-ai-design-skills-more-valuable
    kind: primary
    accessed: 2026-12-27
  - key: hehn
    title: On Integrating Design Thinking for a Human-centered Requirements Engineering (position paper, preprint)
    author: Jennifer Hehn, Daniel Mendez, Falk Uebernickel, Walter Brenner, Manfred Broy
    year: 2019
    url: https://arxiv.org/abs/1908.07223
    kind: commentary
    accessed: 2026-12-27
  - key: scrum-dt
    title: "Joining Forces: Applying Design Thinking Techniques in Scrum Meetings (preprint of a book chapter)"
    author: Franziska Dobrigkeit, Christoph Matthies, Ralf Teusner, Michael Perscheid
    year: 2021
    url: https://arxiv.org/abs/2109.06578
    kind: field
    accessed: 2026-12-27
  - key: llm-sim
    title: "Distorted Perspectives of LLM-Simulated Preferences: Can AI Mislead Design? (preprint, abstract)"
    author: Eduard Kuric, Peter Demcak, Matus Krajcovic
    year: 2026
    url: https://arxiv.org/abs/2605.18311
    kind: field
    accessed: 2026-12-27
x-pb-kit: design-thinking
x-pb-reviewed: 2026-12-27
---
Design thinking, as Stanford's d.school teaches it, is a human-centred design process with five modes: Empathize, Define, Ideate, Prototype and Test. A team learns about particular people, states their problem, generates many answers, and builds rough versions to try with them.[^guide]

## At a glance

![Options widen and narrow twice on a time axis, then testing loops back to the prototypes and sometimes to the problem statement](design-thinking.svg)

Time runs from left to right, and height shows how much is still open. Empathize gathers widely, and Define narrows the findings to one problem statement. Ideate goes wide again, and the team carries two or three ideas into prototypes. Testing feeds the next prototypes, and can show that the problem was framed wrong. The guide draws the modes in a line for simplicity and says they can be taken in various orders.[^guide]

## What people mean by it

A 2021 study chapter says the term is used ambiguously, and gives three uses. It also notes that authors do not agree on the number of steps.[^scrum-dt] This page covers the d.school's five modes, one form of the third use.

| What "we do design thinking" can mean | How to tell | What to expect |
|---|---|---|
| A cognitive style of working that is dominant among designers[^scrum-dt] | People speak of how someone thinks, and name no steps | **Our reading:** no particular schedule or output |
| Bringing design practices into all parts of an organization[^scrum-dt] | The talk is about culture and training across departments | **Our reading:** a change program more than a project |
| An approach to creating new products and services[^scrum-dt] | There is a problem to work on, and steps with techniques for each | Learning about the problem and the user, ideating, then prototyping and testing with users[^scrum-dt] |

**Our reading:** ask what the team will have in hand at the end, and which users it will have met by then. The answers separate a project from a training effort.

## Words used here

| Word | What it means here |
|---|---|
| Mode | The d.school's word for each of the five: Empathize, Define, Ideate, Prototype and Test. They can be taken in various orders.[^guide] **Our reading:** a mode is not a phase that is finished once. |
| Point of view | A problem statement that joins a user, a need and an insight.[^guide] |
| Prototype | A rough version built to try with people, cheap at the start.[^guide] **Our reading:** an engineer may expect working software, which this need not be. |
| Design abilities | Skills that a designer needs whichever version of the process is in use, such as navigating ambiguity and learning from others. The d.school started to articulate them in 2016 and names eight.[^abilities] |

## Where it comes from

The d.school is the Hasso Plattner Institute of Design at Stanford. Its process guide sets out each mode with what it is, why to do it and how.[^guide] The copy this page cites is a file dated November 2010, and this page gives that year. The d.school pages cited here do not say when the five modes were first set out.

The d.school's way of presenting the modes has shifted. In October 2016 Carissa Carter, then its academic director, wrote that teaching had moved on "from the days of five hexagons". She wrote that the hexagons had come to stand for the one design process, although they were only a first recipe.[^abilities] Her article describes eight design abilities, such as navigating ambiguity and learning from others, which the school started to articulate that year.[^abilities]

The page for the 2018 Design Thinking Bootleg, a deck of method cards, still names the same five as components of design thinking and invites readers to start with any card.[^bootleg]

## What it solves

- **Designing from your own assumptions.** The guide says the problems a designer works on are rarely their own. Empathize asks the team to observe people in context, talk with them and watch them do a task.[^guide]
- **Working on a vague problem.** Define ends in a point of view that joins a user, a need and an insight into a problem statement the team can act on.[^guide]
- **Settling on the first idea.** Ideate separates generating ideas from judging them. The guide then advises voting and taking two or three ideas forward, so one majority favorite does not end the search.[^guide]
- **Finding out late that the idea is wrong.** Prototypes start cheap, and testing them refines the solution, teaches more about the user and can correct the problem statement.[^guide]

## What it does not solve

- **The route into working software.** A position paper by five authors, drawing on their research and project experience, says that in design thinking "we pretend too often that problem-solving ends with understanding the problem and building a non-technical prototype". That leaves open the move into software development. The authors work with a double-diamond form of design thinking, not the five modes.[^hehn]
- **Technical questions.** One developer in a study of agile teams said that design thinking "does not really help" in backlog refinement when only technical challenges remain. The same developer found it interesting when aspects of a feature were still unclear.[^scrum-dt]
- **Our reading:** the process guide sets no roles, calendar or decision owner for a project. It has the team vote on which ideas to prototype, but the team still has to settle who decides whether the project goes on, and by when.
- **Our reading:** a test with a few users and a rough prototype tells you how they react to it. It does not tell you how many people will pay for the product.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Problem and solution are both very uncertain | fits | Authors who combine its double-diamond form with requirements engineering advise running it before that work.[^hehn] |
| Parts of a feature are still unclear during backlog refinement | fits | A developer in one study called it "a really interesting approach" there.[^scrum-dt] |
| Only technical questions remain | strains | The same developer said it does not help then.[^scrum-dt] |
| Sprint planning about priority and capacity | strains | One developer in that study called planning "just not a creative process". Another interviewee wanted storyboards and personas whenever backlog items are discussed.[^scrum-dt] |
| You can reach users only at milestones | strains | **Our reading:** Empathize and Test both depend on them. |

## Strengths and weaknesses

- Carter, writing for the school that teaches the modes, says it often makes sense to introduce first-timers to design by following a process.[^abilities] That is an insider's view, and her article reports no comparison with another way of starting.
- **Strength:** parts of it can be used alone. A 2021 study chapter draws on interviews and observations from two earlier studies of agile teams. It lists storyboards, personas, sketching and usability testing among techniques observed or mentioned for Scrum meetings. In one of the two studies, the authors introduced the tools themselves. The chapter takes design thinking as taught at Stanford or at the HPI School in Potsdam.[^scrum-dt]
- **Weakness:** it looks easier than it is. Carter says many organizations that set out to build design into their culture, perhaps most, struggle because they mistake an accessible subject for a shallow one.[^abilities]
- **Weakness:** the time and people it takes. The authors of the position paper call running their design thinking variant as a separate early project resource- and time-intensive. They put it at about 3 to 12 weeks, with a design team of four to six people.[^hehn]
- **Our reading:** the sources here give little evidence that it works better than another approach. The study of agile teams shows use and participants' views, and compares no team against one without it. It cites earlier research on gains such as collaboration and empathy, which this page has not checked.[^scrum-dt]

## How it goes wrong

- **Run as a straight line.** The d.school's introduction to Carter's article says introductory workshops usually work rapidly through the five steps as a line in 90 minutes. It reports no harm from that, and Carter says a recipe experience is sometimes useful at a first encounter.[^abilities] The guide itself calls the line a simplification and tells teams to iterate, both across the modes and within one.[^guide] **Our reading:** the risk is a team that keeps working that way, so watch for a problem statement that never changes.
- **Testing turned into a popularity check.** The guide warns against reducing testing to asking whether people like the solution. It says to keep asking why, and to watch how people use and misuse the prototype.[^guide]
- **Falling for one prototype.** The guide advises against spending long on any one, and says to drop it before you grow too attached.[^guide]
- **Knowledge lost at the handover.** The position paper lists the loss of unwritten knowledge, when the prototype is handed over, as a challenge of running design thinking upfront.[^hehn]
- **Our reading:** another sign is a wall of sticky notes from a workshop where nobody met a user. The Empathize work was skipped, and the point of view is the team's own guess.

## How to adopt it

**Our reading:** steps 1 to 6 follow the guide's modes,[^guide] and step 7 is our addition against the handover risk above.

1. Pick one design question and name the people it affects.
2. Empathize: watch some of them do the task and ask why.
3. Define: write one point of view with the user, the need and the insight.
4. Ideate: list ideas without judging them, then vote and keep two or three.
5. Prototype each at low fidelity. The guide's rule for early stages is "think minutes and cents".[^guide]
6. Test: put them in users' hands, compare, and decide what to change, including the problem statement.
7. Before starting, agree who builds the real thing and have them join the tests.

## How it relates

The [Double Diamond](double-diamond.md) also widens and narrows. It has four phases from the Design Council, while the d.school names five modes. Teams can also bring the techniques into [Scrum](scrum.md) meetings, as the 2021 study chapter describes.[^scrum-dt]

## What changes with AI

In a 2025 article on the d.school's site, lecturer Glenn Fajardo writes that AI makes quick, cheap experiments easier still. He argues that curiosity, experimentation, noticing and reflection then matter more.[^ai]

He also warns that when ideas come this easily, people often give each only a shallow look. Citing psychologist Barry Schwartz, he adds that too many choices can leave people unable to decide. He suggests that we may need to use AI in ways that create useful differences between options, for example by setting unexpected constraints.[^ai]

Simulated users are a separate question. The abstract of a 2026 preprint reports systematic differences between real people's design preferences and those simulated by language models. It compared them on 29 preference tests with 2,073 participants.[^llm-sim]

**Our reading:** use AI to make more and rougher prototypes, and keep real people in Empathize and Test. The abstract describes preference tests and not interviews, so it does not settle how far simulated users can help earlier.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^guide]: Hasso Plattner Institute of Design at Stanford (2010). [An Introduction to Design Thinking: Process Guide (Hasso Plattner Institute of Design at Stanford, 2010)](https://web.archive.org/web/20180503194913id_/https://dschool-old.stanford.edu/sandbox/groups/designresources/wiki/36873/attachments/74b3d/ModeGuideBOOTCAMP2010L.pdf). Primary source, accessed 2026-12-27.

[^abilities]: Carissa Carter, Stanford d.school (2016). [Let's Stop Talking About THE Design Process](https://dschool.stanford.edu/stories/lets-stop-talking-about-the-design-process). Primary source, accessed 2026-12-27.

[^bootleg]: Stanford d.school (2018). [Design Thinking Bootleg (resource page for the 2018 card deck)](https://dschool.stanford.edu/tools/design-thinking-bootleg). Primary source, accessed 2026-12-27.

[^ai]: Glenn Fajardo, Stanford d.school (2025). [Why AI Makes Design Skills More Valuable Than Ever: Creativity in the Age of AI, Part Two](https://dschool.stanford.edu/stories/creativity-ai-design-skills-more-valuable). Primary source, accessed 2026-12-27.

[^hehn]: Jennifer Hehn, Daniel Mendez, Falk Uebernickel, Walter Brenner, Manfred Broy (2019). [On Integrating Design Thinking for a Human-centered Requirements Engineering (position paper, preprint)](https://arxiv.org/abs/1908.07223). Commentary, accessed 2026-12-27.

[^scrum-dt]: Franziska Dobrigkeit, Christoph Matthies, Ralf Teusner, Michael Perscheid (2021). [Joining Forces: Applying Design Thinking Techniques in Scrum Meetings (preprint of a book chapter)](https://arxiv.org/abs/2109.06578). Field study or report, accessed 2026-12-27.

[^llm-sim]: Eduard Kuric, Peter Demcak, Matus Krajcovic (2026). [Distorted Perspectives of LLM-Simulated Preferences: Can AI Mislead Design? (preprint, abstract)](https://arxiv.org/abs/2605.18311). Field study or report, accessed 2026-12-27.
