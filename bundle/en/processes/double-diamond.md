---
type: Process
title: Double Diamond
description: A picture of design work as two rounds of opening up and narrowing down, first on the problem and then on the solution.
x-pb-id: double-diamond
x-pb-kind: framework
x-pb-layer: deciding-what
x-pb-origin:
  by: [Design Council]
  year: 2003
  source: history
x-pb-relations:
  - to: design-thinking
    type: confused-with
    note: Both describe design work that widens and narrows.
x-pb-solves:
  - problem: building-unwanted-things
    how: A whole diamond is spent on understanding the problem before solutions are developed.
    evidence: origin
    source: council
x-pb-does-not-solve:
  - problem: dates-slip
    how: It gives no estimates, durations or rules for when a phase ends.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: fits
    why: The first diamond is for finding out what the problem is before committing to one.
    evidence: origin
    source: council
  - when: { work-type: fixed-scope-contract }
    effect: strains
    why: The first diamond may redefine a problem that the contract has already fixed.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The Design Council's pages on the model do not describe a change for AI.
  source: council
x-pb-sources:
  - key: council
    title: The Double Diamond
    author: Design Council
    year: 2026
    url: https://www.designcouncil.org.uk/resources/the-double-diamond/
    kind: primary
    accessed: 2026-12-26
  - key: history
    title: History of the Double Diamond
    author: Design Council
    year: 2026
    url: https://www.designcouncil.org.uk/resources/the-double-diamond/history-of-the-double-diamond/
    kind: primary
    accessed: 2026-12-26
  - key: eleven-lessons
    title: "The design process (Eleven Lessons study, page dated October 2007, archived copy)"
    author: Design Council
    year: 2007
    url: https://web.archive.org/web/20081202144105/http://www.designcouncil.org.uk/en/About-Design/managingdesign/The-Study-of-the-Design-Process/
    kind: primary
    accessed: 2026-12-26
  - key: framework-2019
    title: "What is the framework for innovation? Design Council's evolved Double Diamond (archived copy)"
    author: Design Council
    year: 2019
    url: https://web.archive.org/web/20190926213512/https://www.designcouncil.org.uk/news-opinion/what-framework-innovation-design-councils-evolved-double-diamond
    kind: primary
    accessed: 2026-12-26
  - key: gustafsson-2019
    title: "Analysing the Double Diamond design process through research and implementation (master's thesis, Aalto University)"
    author: Daniel Gustafsson
    year: 2019
    url: https://aaltodoc.aalto.fi/bitstream/handle/123456789/39285/master_Gustafsson_Daniel_2019.pdf?isAllowed=y&sequence=1
    kind: field
    accessed: 2026-12-26
x-pb-kit: double-diamond
x-pb-reviewed: 2026-12-26
---
The Double Diamond is the Design Council's picture of a design process: widen and then narrow once to find the right problem, and once more to find its solution. The four phases are Discover, Define, Develop and Deliver.[^council]

## At a glance

![Lines of options fan out and close twice on a time axis, with dropped options crossed out and one solution left](double-diamond.svg)

Time runs from left to right, and height shows how many options are still open. Discover widens the range, and Define cuts it to a single brief where the two diamonds meet. Develop widens it again with several possible solutions, and Deliver cuts it to the one that is launched. The dashed arc shows that what the team learns can send it back to the start, so a phase that looked finished may open again.

## Words used here

| Word | What it means here |
|---|---|
| Diamond | One round of widening and then narrowing. The first is for finding the right problem, the second for its solution.[^council] |
| Phase | One of Discover, Define, Develop and Deliver.[^council] **Our reading:** it is not a stage with a gate, since a team can go back. |
| Brief | **Our reading:** the statement of the problem to solve, written where the two diamonds meet. It can differ from the request that started the work. |
| Deliver | The phase that tests the answers at small scale and drops those that will not work.[^council] **Our reading:** in software, "deliver" often means releasing; here testing and narrowing come with it. |

## Where it comes from

In 2003 Richard Eisermann, then Director of Design and Innovation at the Design Council, asked how the organization described the design process. A team there wrote it down as the Double Diamond, and the Design Council began sharing it in 2004.[^history] A Design Council page from 2007 says the diagram was developed through in-house research in 2005, and describes a study of the design process in eleven companies, among them LEGO, Microsoft and Virgin Atlantic.[^eleven-lessons] A Design Council page from 2019 says it was launched in 2004.[^framework-2019] This page gives 2003, the year of the question.

The shape itself was not new. The Design Council's history records that Eisermann had met it before, including in a programme where Gary Hamel called it the Double Diamond and named the four steps differently.[^history]

In 2019 the Design Council put the diamonds at the center of a wider Framework for Innovation, with four principles: put people first, communicate visually and inclusively, collaborate and co-create, and iterate.[^framework-2019]

## What it solves

- **Assuming what the problem is.** Discover is about understanding rather than assuming the problem, with the people affected by it, and Define turns what was found into a challenge that may differ from the first one.[^council]
- **Taking the first idea.** Develop asks for different answers to the defined problem before Deliver tests them at small scale and drops those that will not work.[^council]
- **Our reading:** it gives a team words for where it is. Someone can say "we are still opening up" before anyone commits to one design.

## What it does not solve

- **Running the work.** "It's not an instruction manual on how to design, it's an invitation to get involved," says Tim Browne of IDEO, quoted on the Design Council's page.[^council]
- **Our reading:** it sets no roles, meetings, artifacts or durations, so it cannot by itself tell anyone what to do on Monday.
- **Our reading:** it does not say how much evidence is enough to close a diamond. Teams decide that by judgment or by the date.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| The problem is not yet understood | fits | A whole diamond is set aside for it.[^council] |
| Scope is fixed by a contract | strains | **Our reading:** the Define phase may redefine what is already sold. |
| A small change to a known screen | strains | **Our reading:** two rounds of opening up cost more than the change. |

## Strengths and weaknesses

- **Strength:** one picture separates the two questions, what to solve and how to solve it.[^history]
- **Strength:** it is published under a Creative Commons Attribution license, so teams may copy and adapt it with credit.[^council]
- **Weakness:** the picture looks like four steps in a row. The Design Council's 2019 page states that this is not a linear process.[^framework-2019] Its current page says that learning more about the problem can send teams back to the beginning of a diamond.[^council]
- **Weakness:** both diamonds are drawn the same size. The Design Council's history calls the symmetry a graphic convenience that helped the model spread.[^history] **Our reading:** the size says nothing about how long each diamond should take.

## How it goes wrong

- **Treated as a schedule.** In one master's thesis on a small start-up, adding detailed stages to the model gave the work a falsely linear path, and the loops it needed could not be planned in advance.[^gustafsson-2019]
- **A thin first diamond.** The same thesis concludes that most, if not all, of the problems found in the second diamond could potentially have been avoided by proper evaluation in the first.[^gustafsson-2019]
- **Our reading:** this is one designer's account of their own project. Treat it as a warning sign to watch for.
- **Our reading:** Discover is done to confirm a solution already chosen, and nothing found there changes the brief.

## How to adopt it

The four phase names are the Design Council's.[^council] What to do in each is our reading.

1. Write the question you start with, and name who has the problem.
2. Discover: watch and talk to those people before proposing anything.
3. Define: write one brief that states the problem to solve, and say what you decided to leave out.
4. Develop: make several different answers, including ones you expect to drop.
5. Deliver: test them small, keep one, and record what would send you back.
6. Set a date for closing each diamond, and allow one return.

## How it relates

[Design thinking](design-thinking.md) also describes design work that widens and narrows. **Our reading:** design thinking is a wider body of practice, and the Double Diamond is one named model with four phases.

## What changes with AI

The Design Council's page on the model does not describe a change for AI.[^council]

**Our reading:** an AI tool can produce dozens of mock-ups in Develop, far more than Deliver can test with people. Decide before Develop how many will be tested. Discover still needs the people who have the problem, because a model's account of users is one more assumption to check.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^council]: Design Council (2026). [The Double Diamond](https://www.designcouncil.org.uk/resources/the-double-diamond/). Primary source, accessed 2026-12-26.

[^history]: Design Council (2026). [History of the Double Diamond](https://www.designcouncil.org.uk/resources/the-double-diamond/history-of-the-double-diamond/). Primary source, accessed 2026-12-26.

[^eleven-lessons]: Design Council (2007). [The design process (Eleven Lessons study, page dated October 2007, archived copy)](https://web.archive.org/web/20081202144105/http://www.designcouncil.org.uk/en/About-Design/managingdesign/The-Study-of-the-Design-Process/). Primary source, accessed 2026-12-26.

[^framework-2019]: Design Council (2019). [What is the framework for innovation? Design Council's evolved Double Diamond (archived copy)](https://web.archive.org/web/20190926213512/https://www.designcouncil.org.uk/news-opinion/what-framework-innovation-design-councils-evolved-double-diamond). Primary source, accessed 2026-12-26.

[^gustafsson-2019]: Daniel Gustafsson (2019). [Analysing the Double Diamond design process through research and implementation (master's thesis, Aalto University)](https://aaltodoc.aalto.fi/bitstream/handle/123456789/39285/master_Gustafsson_Daniel_2019.pdf?isAllowed=y&sequence=1). Field study or report, accessed 2026-12-26.
