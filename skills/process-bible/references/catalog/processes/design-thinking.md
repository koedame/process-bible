# Design Thinking (d.school five modes)

`design-thinking` · framework · Deciding what to build · also called Stanford design thinking

A human-centred way to work on a design problem through five modes, Empathize, Define, Ideate, Prototype and Test, as Stanford's d.school teaches them.

* This page as Markdown: https://process-bible.koeda.me/processes/design-thinking.md
* Origin: Stanford d.school, 2010
* Starter kit: [Start with the d.school five modes](../kits/design-thinking.md)
* With AI (re-evaluated): A d.school lecturer argued in 2025 that generative AI makes experiments cheaper and design mindsets more important.[^ai]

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

## How to adopt it

**Our reading:** steps 1 to 6 follow the guide's modes,[^guide] and step 7 is our addition against the handover risk above.

1. Pick one design question and name the people it affects.
2. Empathize: watch some of them do the task and ask why.
3. Define: write one point of view with the user, the need and the insight.
4. Ideate: list ideas without judging them, then vote and keep two or three.
5. Prototype each at low fidelity. The guide's rule for early stages is "think minutes and cents".[^guide]
6. Test: put them in users' hands, compare, and decide what to change, including the problem statement.
7. Before starting, agree who builds the real thing and have them join the tests.

## How it goes wrong

- **Run as a straight line.** The d.school's introduction to Carter's article says introductory workshops usually work rapidly through the five steps as a line in 90 minutes. It reports no harm from that, and Carter says a recipe experience is sometimes useful at a first encounter.[^abilities] The guide itself calls the line a simplification and tells teams to iterate, both across the modes and within one.[^guide] **Our reading:** the risk is a team that keeps working that way, so watch for a problem statement that never changes.
- **Testing turned into a popularity check.** The guide warns against reducing testing to asking whether people like the solution. It says to keep asking why, and to watch how people use and misuse the prototype.[^guide]
- **Falling for one prototype.** The guide advises against spending long on any one, and says to drop it before you grow too attached.[^guide]
- **Knowledge lost at the handover.** The position paper lists the loss of unwritten knowledge, when the prototype is handed over, as a challenge of running design thinking upfront.[^hehn]
- **Our reading:** another sign is a wall of sticky notes from a workshop where nobody met a user. The Empathize work was skipped, and the point of view is the team's own guess.

## Problems it addresses

* `user-needs-unknown`: Its Empathize mode has the team observe and talk with the people it designs for before it defines the problem. (the proposer's own material)[^guide]
* `prototype-too-slow`: Early prototypes are meant to be rough, quick and cheap, and one can be as plain as a wall of notes or a storyboard. (the proposer's own material)[^guide]
* `building-unwanted-things`: **Our reading:** Users respond to prototypes, and what they say can change both the solution and the problem statement.

## Problems it is named as not solving

* `dates-slip`: **Our reading:** The process guide gives no way to estimate how long a project takes and no rule for when to stop iterating.
* `discovery-stops-at-delivery`: **Our reading:** The process guide ends its modes at testing prototypes and sets no routine for research once developers are building.

## The rows the chooser weighs

* Fits `requirements=unknown`: Authors who combine its double-diamond form with requirements engineering advise running it first when problem and solution are very uncertain. (a study or report)[^hehn]
* Fits `work-type=new-product`: **Our reading:** Open problem framing and many candidate ideas have the most room when little has been decided.
* Strains `customer-access=milestones-only`: **Our reading:** Both Empathize and Test need people to watch, talk to and hand prototypes to.

## Relations

* this used-with [Scrum](scrum.md): A 2021 study chapter maps design thinking techniques onto Scrum meetings.
* [Design Sprint](design-sprint.md) derived-from this: A 2024 preprint describes design sprints as rooted in design thinking.
* [Double Diamond](double-diamond.md) confused-with this: Both describe design work that widens and narrows.
* [Human-centred design for interactive systems (ISO 9241-210)](human-centred-design-for-interactive-systems.md) alternative-to this: Both work through user research, making, evaluation and iteration, and a study calls that core widely shared.
* [Lean UX](lean-ux.md) derived-from this: The same 2022 course paper names design thinking as one of its three bases.
* [Participatory Design](participatory-design.md) confused-with this: Our view is that a workshop or interview with users can inform a team without giving those users any say in what is decided.
* [Service Design](service-design.md) confused-with this: The website of This is Service Design Doing heads one section "Service Design (Thinking), applied".

## Comparisons, combinations and tools

* Comparison: [Double Diamond, design thinking and the Design Sprint](../compare/design-process-models.md)

## Sources

[^guide]: Hasso Plattner Institute of Design at Stanford (2010). [An Introduction to Design Thinking: Process Guide (Hasso Plattner Institute of Design at Stanford, 2010)](https://web.archive.org/web/20180503194913id_/https://dschool-old.stanford.edu/sandbox/groups/designresources/wiki/36873/attachments/74b3d/ModeGuideBOOTCAMP2010L.pdf). Primary source, accessed 2026-12-27.

[^abilities]: Carissa Carter, Stanford d.school (2016). [Let's Stop Talking About THE Design Process](https://dschool.stanford.edu/stories/lets-stop-talking-about-the-design-process). Primary source, accessed 2026-12-27.

[^ai]: Glenn Fajardo, Stanford d.school (2025). [Why AI Makes Design Skills More Valuable Than Ever: Creativity in the Age of AI, Part Two](https://dschool.stanford.edu/stories/creativity-ai-design-skills-more-valuable). Primary source, accessed 2026-12-27.

[^hehn]: Jennifer Hehn, Daniel Mendez, Falk Uebernickel, Walter Brenner, Manfred Broy (2019). [On Integrating Design Thinking for a Human-centered Requirements Engineering (position paper, preprint)](https://arxiv.org/abs/1908.07223). Commentary, accessed 2026-12-27.

[^scrum-dt]: Franziska Dobrigkeit, Christoph Matthies, Ralf Teusner, Michael Perscheid (2021). [Joining Forces: Applying Design Thinking Techniques in Scrum Meetings (preprint of a book chapter)](https://arxiv.org/abs/2109.06578). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
