---
type: Process
title: Example Mapping
description: A short, time-boxed conversation that maps one user story into rules, examples and open questions before development starts.
x-pb-id: example-mapping
x-pb-kind: practice
x-pb-layer: deciding-what
x-pb-origin:
  by: [Matt Wynne]
  year: 2015
  source: wynne
x-pb-relations:
  - to: behaviour-driven-development
    type: part-of
    note: Cucumber's documentation lists it as one model for the discovery workshop in BDD.
  - to: user-stories
    type: used-with
    note: Each session starts from one story and may slice new ones out of it.
  - to: product-backlog-refinement
    type: used-with
    note: Wynne notes that some teams hold this conversation during backlog refinement.
  - to: spike
    type: used-with
    note: Wynne names a spike as one way to get information that the conversation lacks.
  - to: user-story-mapping
    type: used-with
    note: Tim Myerscough, on Mechanical Rock's blog, suggests story mapping or impact mapping for the bigger picture.
x-pb-solves:
  - problem: requirements-misread
    how: In two case studies, participants' own ratings indicated that the sessions built shared understanding of user stories that were not too small.
    evidence: field
    source: berends
  - problem: work-starts-unready
    how: Rules, examples and open questions are mapped before a story is pulled into development, which shows when it is not ready.
    evidence: origin
    source: wynne
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: When nobody present knows an answer, the card records the question, and finding out may take user research, a spike or another person.
    evidence: origin
    source: wynne
  - problem: flat-backlog-loses-big-picture
    how: It maps one story at a time and does not show how stories add up to what a user does.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: A short session on one story can be held shortly before that story is built.
    evidence: reading
  - when: { requirements: unknown }
    effect: strains
    why: Too much uncertainty can keep a story from fitting the time box; Wynne suggests slicing it or letting the product person do homework.
    evidence: origin
    source: wynne
  - when: { work-type: maintenance-operations }
    effect: strains
    why: Fixes of an hour or two may cost almost as much to discuss as to do.
    evidence: reading
  - when: { customer-access: milestones-only }
    effect: strains
    why: The method expects a product person in the room, and without one questions may stay undecided.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: Cucumber's documentation page on the technique does not mention AI.
  source: cucumber-doc
x-pb-sources:
  - key: wynne
    title: Introducing Example Mapping
    author: [Matt Wynne]
    year: 2015
    url: https://cucumber.io/blog/bdd/example-mapping-introduction/
    kind: primary
    accessed: 2026-12-27
  - key: cucumber-doc
    title: Example Mapping (Cucumber documentation)
    author: [Cucumber]
    year: 2026
    url: https://cucumber.io/docs/bdd/example-mapping/
    kind: primary
    accessed: 2026-12-27
  - key: cucumber-workshop
    title: Discovery workshop
    author: [Cucumber]
    year: 2026
    url: https://cucumber.io/docs/bdd/discovery-workshop/
    kind: primary
    accessed: 2026-12-27
  - key: berends
    title: "Refining User Stories via Example Mapping: An Empirical Investigation"
    author: [Jasper Berends, Fabiano Dalpiaz]
    year: 2021
    url: https://webspace.science.uu.nl/~dalpi001/papers/bere-dalp-2021-re.pdf
    kind: field
    accessed: 2026-12-27
  - key: crispin
    title: Experiment with Example Mapping
    author: [Lisa Crispin]
    year: 2016
    url: https://lisacrispin.com/2016/06/02/experiment-example-mapping/
    kind: field
    accessed: 2026-12-27
  - key: sinclair
    title: How to do Example Mapping
    author: [Toby Sinclair]
    year: 2016
    url: https://www.tobysinclair.com/post/how-to-do-example-mapping
    kind: field
    accessed: 2026-12-27
  - key: myerscough
    title: "Effective Example Mapping: Better BDD Story Discussions"
    author: [Tim Myerscough]
    year: 2020
    url: https://www.mechanicalrock.io/blog/effective-example-mapping
    kind: field
    accessed: 2026-12-27
  - key: calzoni
    title: How Example Mapping Improved My Team's Development Process
    author: [Corrado Calzoni]
    year: 2021
    url: https://corradocalzoni.com/2021-02-14-how-example-mapping-improved-my-team-s-development-process/
    kind: field
    accessed: 2026-12-27
x-pb-kit: example-mapping
x-pb-reviewed: 2026-12-27
---
Example Mapping is a way to hold the conversation that clarifies a user story's acceptance criteria before development starts. The group writes the story, its rules, examples of those rules and the unanswered questions on cards of four colors, and arranges them as a map.[^wynne]

## At a glance

![One story spreads over about 25 minutes into three rules, with examples as dots, one slice set aside and open questions parked; a thumb vote, as used at Cucumber, then decides whether it is ready for development, and a story too big or uncertain is mapped again later](example-mapping.svg)

Time runs from left to right. One story opens into rules, each rule collects the examples that illustrate it, and some rules need none. Questions that nobody present can answer are written down and parked, and part of the story may be sliced off for later. Wynne expects about 25 minutes for a well-understood, well-sized story. At Cucumber a quick thumb vote then decides whether it is ready to pull into development, and a few minor questions may remain open.[^wynne]

## Words used here

| Word | What it means here |
|---|---|
| Rule | A rule, or acceptance criterion, of the story, written on a blue card.[^wynne] |
| Example | A case that illustrates a rule, written on a green card under it and named loosely.[^wynne] **Our reading:** it is not yet an automated test. |
| Question | Something nobody present can answer, written on a red card and parked.[^wynne] |
| Discovery workshop | A conversation in which technical and business people explore and agree as much as they can about the behaviour wanted from a story.[^cucumber-workshop] **Our reading:** it is much narrower than product discovery. |
| Gherkin scenarios | **Our reading:** examples written in the Given, When, Then form that Cucumber can run, unlike the rough list on the cards. |

## Where it comes from

Matt Wynne, then project lead of Cucumber, described it on the Cucumber blog in December 2015. He wrote that many teams found the conversation about acceptance criteria unstructured, too long and boring, so they held it irregularly or gave up.[^wynne] Lisa Crispin writes that she learned about it from him at the Agile 2015 conference.[^crispin]

The yellow card holds the story and the blue cards its rules, or acceptance criteria. Green cards hold examples under each rule, and red cards hold questions.[^wynne] Cucumber's documentation presents it as one of several models for a discovery workshop. In that Behaviour-Driven Development conversation, technical and business people explore and agree as much as they can about the behaviour wanted from a story.[^cucumber-workshop]

Wynne grants that writing formal Gherkin scenarios during the session is sometimes valuable, but generally thinks it a bad idea. In his view the true purpose "is to reach a shared understanding of what it will take for the story to be done", and staying low-tech, with a list of rough examples, gets there much faster.[^wynne]

## What it solves

- **Different pictures of one story.** Two longitudinal case studies found that it contributes to shared understanding within a team, under conditions such as stories that are not too small. The evidence is questionnaires, observation and group interviews, with no team using another method for comparison. The first author taught the technique and facilitated the first two sessions in each case.[^berends]
- **Large stories entering a Sprint.** Wynne writes that it acts as a filter against big stories that bring surprises shortly before the demo.[^wynne]
- **Talk that goes round in circles.** When the group lacks information, it records the question and moves on. Wynne calls this turning "an unknown unknown into a known unknown".[^wynne]

## What it does not solve

- **Finding the answers.** A red card records that nobody knows. Someone may still have to do user research, run a spike or bring in a missing person.[^wynne]
- **Written specifications and automated tests.** For a team with a fairly mature domain language, Wynne prefers that the developer and tester draft Gherkin afterwards. He also says writing it together has immense value, especially early in a project.[^wynne]
- **The view across stories.** Tim Myerscough, on Mechanical Rock's blog, points those looking at the bigger picture to story mapping or impact mapping.[^myerscough]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Stories are refined shortly before they are built | fits | **Our reading:** a short session on one story can follow the order of the work as it changes. |
| A story carries much uncertainty | strains | It may not fit the time box. Wynne suggests slicing it, or letting the product person do homework before another session.[^wynne] |
| Mostly very small stories or fixes | strains | In one of two case studies, the authors judged a 30-minute session clearly too expensive for a story estimated at one or two hours. The Product Owner grouped related stories.[^berends] |
| The product side is rarely available | strains | **Our reading:** questions pile up with nobody to decide them. |

For distributed teams, Wynne mentions shared documents, spreadsheets with colored cells and mind maps as substitutes for cards.[^wynne] Crispin's team, with remote members, wrote the maps as text in its project tracker.[^crispin]

## Strengths and weaknesses

- **Our reading:** the cards show where a story is in trouble. In Wynne's account, many questions mean there is much to learn, many rules mean the story is big, and many examples under one rule may mean the rule hides several.[^wynne] Sinclair also reads the card colors as signs of readiness.[^sinclair]
- Sinclair reports that with his teams these conversations went from an hour to 30 minutes, held more often.[^sinclair]
- Crispin reports that her team's story rejection rate and cycle time went down. Her team also changed when the meeting was held and who came, and she gives no numbers.[^crispin]
- In one case study, participants said the output also helped team members who had not attended to see what a story was about.[^berends]
- **Weakness:** it takes practice. The authors of the case studies conclude that a team needs about two moderated sessions, and should be able to run one largely on its own from the third.[^berends]
- **Our reading:** the evidence is narrow. The study covered two organizations for a few weeks and did not follow stories into implementation.[^berends] The other accounts here are people describing their own work.

## How it goes wrong

- **One person does the work.** At one company, one of three participants did most of the work in the first four sessions. Before the fifth, that participant agreed to ask the other two for their view first, and they took part much more.[^berends]
- **Too many small stories in one sitting.** At the same company, sessions that grouped five still worked, while one with nine caused a loss of focus.[^berends]
- **Strictness about wording.** Calzoni reports that his team wasted a couple of sessions on strict syntax and almost lost people's engagement.[^calzoni]
- **Discussion drifts.** Myerscough has seen new teams wander out of scope and run long. He reports that one team, in its first session with short timed stages including silent writing, mapped a story in 22 minutes.[^myerscough]

## How to adopt it

1. Pick one story that is due soon[^cucumber-workshop] and large enough to be worth a discussion.[^berends]
2. Invite at least a developer, a tester and a product person.[^wynne] For a discovery workshop, Cucumber's documentation suggests three to six people.[^cucumber-workshop]
3. Set a timer for 25 minutes.[^wynne] Write the story first, then add rules, examples and questions in whatever order the talk produces them.[^berends]
4. Name examples loosely, as "the one where the customer forgot his receipt".[^wynne] If nobody knows the outcome, write a question instead.[^wynne]
5. End with a thumb vote on whether the story is ready.[^wynne]
6. Ask someone to facilitate while the group is still learning.[^wynne]

Wynne recommends frequent sessions, often every other day, over one large batch.[^wynne]

## How it relates

It works on one [User Story](user-stories.md) at a time, and the blue cards are that story's acceptance criteria.[^wynne] Teams may hold the conversation during [Product Backlog Refinement](product-backlog-refinement.md) or in a separate session. Wynne names a "three amigos meeting", a specification workshop and a discovery workshop.[^wynne]

Within Behaviour-Driven Development it is a model for the discovery workshop, which Cucumber advises holding as late as possible before development on a story begins.[^cucumber-workshop] A [Spike](spike.md) can answer a question that the cards leave open.[^wynne] **Our reading:** the thumb vote resembles a [Definition of Ready](definition-of-ready.md) check, but it is a judgement about one story rather than a standing list.

## What changes with AI

Wynne's post says nothing about AI, and neither do Cucumber's current pages on the technique and the discovery workshop.[^wynne][^cucumber-doc][^cucumber-workshop] None of the field accounts cited here reports using it with AI tools.

- **Our reading:** an assistant can propose examples and edge cases before or during a session. The people who own the story still have to say which are right.
- **Our reading:** when an agent will write the code, the rules and examples are useful input for it. An open question left in that input invites a guess, so settle it or mark it out of scope.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^wynne]: Matt Wynne (2015). [Introducing Example Mapping](https://cucumber.io/blog/bdd/example-mapping-introduction/). Primary source, accessed 2026-12-27.

[^cucumber-doc]: Cucumber (2026). [Example Mapping (Cucumber documentation)](https://cucumber.io/docs/bdd/example-mapping/). Primary source, accessed 2026-12-27.

[^cucumber-workshop]: Cucumber (2026). [Discovery workshop](https://cucumber.io/docs/bdd/discovery-workshop/). Primary source, accessed 2026-12-27.

[^berends]: Jasper Berends, Fabiano Dalpiaz (2021). [Refining User Stories via Example Mapping: An Empirical Investigation](https://webspace.science.uu.nl/~dalpi001/papers/bere-dalp-2021-re.pdf). Field study or report, accessed 2026-12-27.

[^crispin]: Lisa Crispin (2016). [Experiment with Example Mapping](https://lisacrispin.com/2016/06/02/experiment-example-mapping/). Field study or report, accessed 2026-12-27.

[^sinclair]: Toby Sinclair (2016). [How to do Example Mapping](https://www.tobysinclair.com/post/how-to-do-example-mapping). Field study or report, accessed 2026-12-27.

[^myerscough]: Tim Myerscough (2020). [Effective Example Mapping: Better BDD Story Discussions](https://www.mechanicalrock.io/blog/effective-example-mapping). Field study or report, accessed 2026-12-27.

[^calzoni]: Corrado Calzoni (2021). [How Example Mapping Improved My Team's Development Process](https://corradocalzoni.com/2021-02-14-how-example-mapping-improved-my-team-s-development-process/). Field study or report, accessed 2026-12-27.
