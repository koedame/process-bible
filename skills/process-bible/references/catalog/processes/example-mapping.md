# Example Mapping

`example-mapping` · practice · Deciding what to build

A short, time-boxed conversation that maps one user story into rules, examples and open questions before development starts.

* This page as Markdown: https://process-bible.koeda.me/processes/example-mapping.md
* Origin: Matt Wynne, 2015
* Starter kit: [Start Example Mapping](../kits/example-mapping.md)
* With AI (no-change-reported): Cucumber's documentation page on the technique does not mention AI.[^cucumber-doc]

## Words used here

| Word | What it means here |
|---|---|
| Rule | A rule, or acceptance criterion, of the story, written on a blue card.[^wynne] |
| Example | A case that illustrates a rule, written on a green card under it and named loosely.[^wynne] **Our reading:** it is not yet an automated test. |
| Question | Something nobody present can answer, written on a red card and parked.[^wynne] |
| Discovery workshop | A conversation in which technical and business people explore and agree as much as they can about the behaviour wanted from a story.[^cucumber-workshop] **Our reading:** it is much narrower than product discovery. |
| Gherkin scenarios | **Our reading:** examples written in the Given, When, Then form that Cucumber can run, unlike the rough list on the cards. |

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

## How to adopt it

1. Pick one story that is due soon[^cucumber-workshop] and large enough to be worth a discussion.[^berends]
2. Invite at least a developer, a tester and a product person.[^wynne] For a discovery workshop, Cucumber's documentation suggests three to six people.[^cucumber-workshop]
3. Set a timer for 25 minutes.[^wynne] Write the story first, then add rules, examples and questions in whatever order the talk produces them.[^berends]
4. Name examples loosely, as "the one where the customer forgot his receipt".[^wynne] If nobody knows the outcome, write a question instead.[^wynne]
5. End with a thumb vote on whether the story is ready.[^wynne]
6. Ask someone to facilitate while the group is still learning.[^wynne]

Wynne recommends frequent sessions, often every other day, over one large batch.[^wynne]

## How it goes wrong

- **One person does the work.** At one company, one of three participants did most of the work in the first four sessions. Before the fifth, that participant agreed to ask the other two for their view first, and they took part much more.[^berends]
- **Too many small stories in one sitting.** At the same company, sessions that grouped five still worked, while one with nine caused a loss of focus.[^berends]
- **Strictness about wording.** Calzoni reports that his team wasted a couple of sessions on strict syntax and almost lost people's engagement.[^calzoni]
- **Discussion drifts.** Myerscough has seen new teams wander out of scope and run long. He reports that one team, in its first session with short timed stages including silent writing, mapped a story in 22 minutes.[^myerscough]

## Problems it addresses

* `requirements-misread`: In two case studies, participants' own ratings indicated that the sessions built shared understanding of user stories that were not too small. (a study or report)[^berends]
* `work-starts-unready`: Rules, examples and open questions are mapped before a story is pulled into development, which shows when it is not ready. (the proposer's own material)[^wynne]

## Problems it is named as not solving

* `user-needs-unknown`: When nobody present knows an answer, the card records the question, and finding out may take user research, a spike or another person. (the proposer's own material)[^wynne]
* `flat-backlog-loses-big-picture`: **Our reading:** It maps one story at a time and does not show how stories add up to what a user does.

## The rows the chooser weighs

* Fits `requirements=evolving`: **Our reading:** A short session on one story can be held shortly before that story is built.
* Strains `requirements=unknown`: Too much uncertainty can keep a story from fitting the time box; Wynne suggests slicing it or letting the product person do homework. (the proposer's own material)[^wynne]
* Strains `work-type=maintenance-operations`: **Our reading:** Fixes of an hour or two may cost almost as much to discuss as to do.
* Strains `customer-access=milestones-only`: **Our reading:** The method expects a product person in the room, and without one questions may stay undecided.

## Relations

* this part-of [Behaviour-Driven Development](behaviour-driven-development.md): Cucumber's documentation lists it as one model for the discovery workshop in BDD.
* this used-with [User Stories](user-stories.md): Each session starts from one story and may slice new ones out of it.
* this used-with [Product Backlog Refinement](product-backlog-refinement.md): Wynne notes that some teams hold this conversation during backlog refinement.
* this used-with [Spike](spike.md): Wynne names a spike as one way to get information that the conversation lacks.
* this used-with [User Story Mapping](user-story-mapping.md): Tim Myerscough, on Mechanical Rock's blog, suggests story mapping or impact mapping for the bigger picture.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^wynne]: Matt Wynne (2015). [Introducing Example Mapping](https://cucumber.io/blog/bdd/example-mapping-introduction/). Primary source, accessed 2026-12-27.

[^cucumber-doc]: Cucumber (2026). [Example Mapping (Cucumber documentation)](https://cucumber.io/docs/bdd/example-mapping/). Primary source, accessed 2026-12-27.

[^cucumber-workshop]: Cucumber (2026). [Discovery workshop](https://cucumber.io/docs/bdd/discovery-workshop/). Primary source, accessed 2026-12-27.

[^berends]: Jasper Berends, Fabiano Dalpiaz (2021). [Refining User Stories via Example Mapping: An Empirical Investigation](https://webspace.science.uu.nl/~dalpi001/papers/bere-dalp-2021-re.pdf). Field study or report, accessed 2026-12-27.

[^crispin]: Lisa Crispin (2016). [Experiment with Example Mapping](https://lisacrispin.com/2016/06/02/experiment-example-mapping/). Field study or report, accessed 2026-12-27.

[^sinclair]: Toby Sinclair (2016). [How to do Example Mapping](https://www.tobysinclair.com/post/how-to-do-example-mapping). Field study or report, accessed 2026-12-27.

[^myerscough]: Tim Myerscough (2020). [Effective Example Mapping: Better BDD Story Discussions](https://www.mechanicalrock.io/blog/effective-example-mapping). Field study or report, accessed 2026-12-27.

[^calzoni]: Corrado Calzoni (2021). [How Example Mapping Improved My Team's Development Process](https://corradocalzoni.com/2021-02-14-how-example-mapping-improved-my-team-s-development-process/). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
