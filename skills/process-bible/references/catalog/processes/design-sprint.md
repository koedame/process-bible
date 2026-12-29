# Design Sprint

`design-sprint` · workflow · Deciding what to build · also called Google Design Sprint

A five-day process in which a small team turns a big challenge into a realistic prototype and watches customers react to it.

* This page as Markdown: https://process-bible.koeda.me/processes/design-sprint.md
* Origin: Jake Knapp, 2010
* Starter kit: [Run your first Design Sprint](../kits/design-sprint.md)
* With AI (re-evaluated): The authors now offer it for deciding what to build as AI moves the cost of building toward zero.[^guide]

## Words used here

| Word | What it means here |
|---|---|
| Decider | The person with the say, who chooses what gets tested and settles the next step.[^guide] |
| Prototype | Something built on Thursday that only has to be real enough to draw honest reactions, and is meant to be thrown away.[^guide] |
| Discovery | Early research on a problem.[^rosala-2020] **Our reading:** a design sprint does not stand in for it. |

## What it solves

- **Spending months before anyone reacts.** GV presents the sprint as a shortcut to learning without building and launching.[^gv]
- **Debate that does not end.** GV says a sprint can short-circuit debate that keeps going round, and fit months of time into one week.[^gv]
- **Arguing over ideas nobody can see.** On Thursday the storyboard becomes a prototype that only has to be real enough to draw honest reactions.[^guide]
- **Our reading:** it forces a named person to choose, on a known day, between options that are written down side by side.

## What it does not solve

- **Learning who the users are.** In a course study, some students missed user involvement during the sprint. The authors say research on context and user requirements should be done before it starts.[^larusdottir-2019]
- **Thorough evaluation.** The same authors say the fifth day gives basic user testing, and that more thorough evaluation might be needed for better results.[^larusdottir-2019]
- **Our reading:** it does not build the product. The prototype is meant to be thrown away,[^guide] so the engineering estimate, the architecture and the release all come after Friday.
- **Our reading:** five interviews can show whether people understand and want something enough to try it during an interview. They cannot show how many will pay or keep using it.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new idea, before money goes into creating it | fits | The authors offer it for seeing customer reactions first.[^book-site] |
| High stakes, too little time, or a team that is stuck | fits | These are the three cases the authors name.[^guide] |
| Nothing is known yet about users and their needs | strains | A course study says that research belongs before the sprint.[^larusdottir-2019] |
| Customers can be reached only at set milestones | strains | **Our reading:** Friday needs five of the right people, confirmed within days. |
| The team also handles urgent support | strains | **Our reading:** the authors ask for five full days[^guide], which interruptions will break. |

## Strengths and weaknesses

- **Strength:** the steps are spelled out, and each feeds the next. In a two-week design course, 19 students ran it in the first week. They rated the whole process above every other item they were asked about, and liked its detailed instructions and time limits.[^larusdottir-2019] These are ratings of the process. The paper does not assess the designs the students made.
- **Strength:** in one company case, a sprint on an internal IT service, based on the company's own format, which suggests four days, produced a prototype and a backlog that the team later followed. The thesis author facilitated that sprint and compared it with no other way of working, so it is not an independent test.[^housin-2021]
- **Weakness:** the authors say first-time teams in particular need all five days.[^guide] **Our reading:** for a team of seven, the largest the authors suggest, that is 35 person-days on one challenge.[^guide]
- **Weakness:** customers enter on the last day. After the course, many students reflected that user research before the sprint might have helped, and one felt that starting without it was like cheating.[^larusdottir-2019]
- **Evidence:** a 2019 online survey by Nielsen Norman Group asked about discovery, the early research on a problem. Of 249 practitioners, 24% said their last discovery phase included a design sprint. It was a convenience sample, and the figure does not say whether the sprints helped.[^rosala-2020]
- **Our reading:** how much a sprint improves outcomes is open. Of the studies cited here, only the course paper compares a year using a sprint with a year without one. It compares how students rated single methods, and calls that comparison indicative.[^larusdottir-2019]

## How to adopt it

1. Choose a big challenge, and get a Decider who will take part or name a delegate.[^guide]
2. Recruit a team of seven or fewer with different skills, pick a facilitator, and block five full days.[^guide]
3. Before the week, do the background research on the users, their context and their requirements.[^larusdottir-2019]
4. Monday: set a long-term goal, list the questions, map the problem, hear experts, and choose a target.[^guide]
5. Tuesday: look at existing solutions, then have each person sketch alone. Start recruiting customers.[^guide]
6. Wednesday: critique the sketches, let the Decider choose, and draw a storyboard.[^guide]
7. Thursday: build the prototype, do a trial run of it and write the interview script. Friday: interview five customers while the team watches, then record the next step.[^guide]

## How it goes wrong

- **No Decider in the room.** The authors warn that without one, decisions will not stick.[^guide] If the Decider cannot join the entire sprint, they ask for a delegate who can.[^guide]
- **Used in place of discovery.** Nielsen Norman Group's author warns that cutting discovery short, or swapping it for a design sprint, may leave some teams starting design from solution ideas that rest on no real problem.[^rosala-2020]
- **A team unsure of its roles.** In the thesis's company case, participants were at first confused about their roles and worried about the time, and one suggestion was to skip the process and discuss a plan at once. By the second day, most concluded that the approach let them be more creative.[^housin-2021]
- **Our reading:** the prototype tests well and is treated as half-built software. Say on Monday that it will be thrown away.
- **Our reading:** the Decider's choice is treated as the test result. That choice picks what to test; Friday says how people reacted to it.

## Problems it addresses

* `building-unwanted-things`: Customers react to a prototype on Friday, before the team builds and launches the product. (the proposer's own material)[^gv]
* `prototype-too-slow`: **Our reading:** The team sets aside one day, Thursday, to turn a storyboard into a realistic fake.

## Problems it is named as not solving

* `user-needs-unknown`: It expects knowledge of the context and user requirements before Monday, and its own customer contact comes on Friday. (a study or report)[^larusdottir-2019]
* `discovery-stops-at-delivery`: **Our reading:** It is one week on one challenge; the authors mention follow-up sprints and say customer interviews can be run at any time, but their guide sets no routine for either.

## The rows the chooser weighs

* Fits `work-type=new-product`: It is offered as a way to test a new idea before paying to create it. (the proposer's own material)[^book-site]
* Fits `cost-of-late-change=high`: Customer reactions arrive before the time and expense of the real thing are spent. (the proposer's own material)[^book-site]
* Strains `requirements=unknown`: One course study says background research on context and requirements should be done before the sprint starts. (a study or report)[^larusdottir-2019]
* Strains `customer-access=milestones-only`: **Our reading:** Friday needs five target customers on a date fixed a few days ahead.
* Strains `work-type=maintenance-operations`: **Our reading:** Five blocked days are hard to protect for people who must answer urgent requests.

## Relations

* this derived-from [Design Thinking (d.school five modes)](design-thinking.md): A 2024 preprint describes design sprints as rooted in design thinking.
* this confused-with [Sprint](sprint.md): Both are called sprints; a Scrum Sprint repeats as the team's working cycle, and a Design Sprint is a five-day workshop on one challenge.
* [Product Discovery](product-discovery.md) used-with this: Cagan describes a one-week discovery sprint, which some call a design sprint, as one way to do discovery work.
* [RITE Method](rite-method.md) alternative-to this: Our reading: both try a prototype on people, and RITE changes it between participants while the test is still running.

## Comparisons, combinations and tools

* Comparison: [Double Diamond, design thinking and the Design Sprint](../compare/design-process-models.md)

## Sources

[^gv]: GV (n.d.). [The Design Sprint](https://www.gv.com/sprint/). Primary source, accessed 2026-12-27.

[^guide]: Jake Knapp, John Zeratsky (n.d.). [Design Sprint: How to solve big problems and test new ideas in just five days](https://www.character.vc/guide/design-sprint). Primary source, accessed 2026-12-27.

[^book-site]: Character Capital (n.d.). [Sprint: How to Solve Big Problems and Test New Ideas in Just Five Days (the authors' page for the book)](https://www.character.vc/sprint). Primary source, accessed 2026-12-27.

[^larusdottir-2019]: Marta Larusdottir, Virpi Roto, Jan Stage, Andrés Lucero, Ilja Šmorgun (2019). [Balance Talking and Doing! Using Google Design Sprint to Enhance an Intensive UCD Course](https://users.aalto.fi/~luceroa1/publications/2019/larusdottir19_balance.pdf). Field study or report, accessed 2026-12-27.

[^housin-2021]: Mazin Housin (2021). [The impact of Design Thinking in innovation: A case study at Scania IT (master's level thesis, KTH)](https://www.diva-portal.org/smash/get/diva2:1622350/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^rosala-2020]: Maria Rosala (2020). [How Well Discovery Phases Are Performed in UX Projects](https://www.nngroup.com/articles/discoveries-in-industry-revealed/). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
