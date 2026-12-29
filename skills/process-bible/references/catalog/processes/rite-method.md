# RITE Method

`rite-method` · workflow · Deciding what to build · also called Rapid Iterative Testing and Evaluation

A way of running a usability test in which the team changes the design as soon as a problem and its fix are clear, then tries the change on later participants.

* This page as Markdown: https://process-bible.koeda.me/processes/rite-method.md
* Origin: Michael C. Medlock, Dennis Wixon, Mark Terrano, Ramon L. Romero, Bill Fulton, 2002
* Starter kit: [Start a RITE test](../kits/rite-method.md)
* With AI (no-change-reported): The 2002 method predates current AI tools, and the published summary of Medlock's 2018 chapter on it mentions no AI step.[^medlock-2018]

## Words used here

| Word | What it means here |
|---|---|
| Issue | A problem seen in a session, sorted by how clear its cause and solution are.[^medlock-2002] |
| Re-fix | Changing a fix again because a later participant showed that it did not work.[^medlock-2002] |
| Decision makers | The people on the development team who decide whether an issue warrants a change. They take part in the test, which is more than a commitment to attend and review.[^medlock-2002] |

## What it solves

- **Findings that are not acted on.** The team plans time for fixes before the test, and decision makers take part. In the case study the team found 31 problems and gave 30 of them a fix.[^medlock-2002]
- **Fixes that do not work.** A later participant tries each change. In the case study some changes had to be fixed again.[^medlock-2002]
- **Problems hidden behind other problems.** Once an early blocker was gone, participants got further into the tutorial and met issues the team had not yet seen.[^medlock-2002]

## What it does not solve

- **Rare problems.** The authors warn that small samples between changes can let less frequent but important problems slip through.[^medlock-2002]
- **Large changes during the test.** The team starts a clear fix that it cannot build quickly, and tries it only once it is ready.[^medlock-2002] **Our reading:** some will miss the last participant and go unchecked.
- **Our reading:** it does not tell you what to build. The team chooses the tasks before the first session, so the test cannot say whether they are the right ones.
- **Our reading:** passing the test is not market success. The authors report strong sales for the game, and also say it is practically impossible to tie sales to one method.[^medlock-2002]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| The design can be changed within hours or overnight | fits | The method requires it; the authors' examples are less than 2 hours, or before the next day of testing.[^medlock-2002] |
| Decision makers will attend and act | fits | The authors make this a condition, and say attending and reviewing is not enough.[^medlock-2002] |
| The usability engineer is new to the domain | strains | The authors say a more traditional test is more appropriate then.[^medlock-2002] |
| Missing one rare error is unacceptable | strains | The authors name this as a case where very small samples are risky.[^medlock-2002] |
| Participants are hard to recruit | strains | **Our reading:** each change needs new people to check it. |
| Nobody agrees on what users must be able to do | strains | The method needs that agreement before the test, because it sets how serious each issue is.[^medlock-2002] |

## Strengths and weaknesses

- **Strength:** each change gets a check inside the same test. After the last change, six more participants showed none of the fixed issues again.[^medlock-2002] The authors calculate they are at least 88% likely to have fixed all addressed issues if each had a 0.30 likelihood of occurring, and 47% likely at 0.10.[^medlock-2002]
- **Our reading:** the evidence is weak. The 2002 paper reports one case with no comparison group, and its authors include a designer of the game.[^medlock-2002] They write of "the fixes we made", so they were not outside judges.[^medlock-2002]
- Some fixes fail the first time. In the case study 6 changes needed fixing again. The paper's table lists 36 fixes including re-fixes and gives a re-fix ratio of 20%.[^medlock-2002] **Our reading:** by the paper's own formula, 6 of 36 is about 17%. The authors count catching failed fixes as a gain over traditional tests, which often lack the time or resources to find them.[^medlock-2002]
- **Weakness:** some practitioners who "reluctantly admitted to using" the method had reservations. A problem seen by one to three participants might never be seen again, and so few would not find every problem.[^medlock-2002] The authors accept the first risk when the problem and solution are obvious. On the second, they report that rapid iteration raised their chance of detecting problems, as participants completed more tasks.[^medlock-2002]

A fix rate as high as the case study's is not a given. A 2020 paper on an app for dementia care reports 29 issues in a RITE study, of which the team addressed eight through software updates; none of the eight came back.[^gomes-2020] The two studies counted different things. The 2002 test recorded failures and errors, while the 29 also include complaints, the most frequent type, and feature requests.[^medlock-2002][^gomes-2020] As primary reasons for leaving 21, the paper gives low severity or priority, disagreement about the change, requests out of scope, and unsuitability for the target users or setting.[^gomes-2020] Its first author thanks Dennis Wixon, a co-author of the 2002 paper, as one of her advisors and mentors.[^gomes-2020]

## How to adopt it

The smallest version that is still RITE, following the 2002 paper:[^medlock-2002]

1. Agree the tasks every user must be able to do without exception, and define who the participants are.
2. Name a decision maker who attends each session, and keep developer time free for fixes.
3. After each participant, sort each issue: clear cause and quick fix; clear fix that takes longer; no obvious cause; or possibly caused by the test itself.
4. Fix the first kind before the next person. Start the second kind and use it when ready. Collect more data on the other two.
5. After the last change, keep testing with new participants until you are confident the fixes hold. The paper sets no fixed number and points to binomial probability tables.

**Our reading:** keep a short log with one line per change: what was seen, what changed, and how many later participants passed that point. Leave gaps between sessions that are long enough to make a fix.

## How it goes wrong

- **Changing before the issue or the fix is clear.** A poor fix can break something else. This happened a couple of times in the case study; to the authors' knowledge, they caught and fixed them.[^medlock-2002]
- **Too many changes at once.** When the experience gets worse, it may be hard to tell which change did it.[^medlock-2002]
- **Too few participants after the last change.** Without enough of them, nothing guarantees that the changes did better than the version tested before.[^medlock-2002]
- **The wrong participants.** The dementia care team tested with students, mostly graduate students in interactive media and games. It says this may have drawn time toward less relevant complaints and away from other issues. It still judged the study a valuable step.[^gomes-2020]
- **Our reading:** rounds that are really batches. A KTH degree project that says it used RITE ran three rounds of two people and changed the design between rounds.[^curtsson-2021] The mean System Usability Scale score of each pair rose from 80 in the first round to 96.25 in the third, with no comparison against another way of testing.[^curtsson-2021] A fix then waits for the whole round, so check which changes anyone tried afterwards.

## Problems it addresses

* `usability-problems-stay`: It sets aside time to fix before testing and checks each fix with later participants; its case study reports a fix for 30 of 31 problems found. (the proposer's own material)[^medlock-2002]

## Problems it is named as not solving

* `user-needs-unknown`: **Our reading:** It tests whether people can do tasks the team listed beforehand, and does not study what work they have to do.[^medlock-2002]
* `building-unwanted-things`: **Our reading:** A tutorial or screen that everyone can use may still belong to a product that few people want.

## The rows the chooser weighs

* Strains `requirements=unknown`: **Our reading:** The team and the usability engineer must agree before the test on the tasks every user has to be able to do.[^medlock-2002]
* Strains `customer-access=milestones-only`: **Our reading:** Every change needs further participants to check it, soon after it is made.
* Fits `who-writes-code=mostly-agents`: **Our reading:** If agents shorten the time to change a prototype, a fix can more often be ready for the next participant.

## Relations

* this alternative-to [Design Sprint](design-sprint.md): Our reading: both try a prototype on people, and RITE changes it between participants while the test is still running.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^medlock-2002]: Michael C. Medlock, Dennis Wixon, Mark Terrano, Ramon L. Romero, Bill Fulton (2002). [Using the RITE method to improve products; a definition and a case study](https://web.archive.org/web/20101224030539id_/http://www.microsoft.com/playtest/Publications/Using%20the%20RITE%20Method%20to%20improve%20products.doc;%20a%20definition%20and%20a%20case%20study.doc). Primary source, accessed 2026-12-27.

[^medlock-2018]: Michael C. Medlock (2018). [The Rapid Iterative Test and Evaluation Method (RITE) (chapter, Crossref record with abstract)](https://api.crossref.org/works/10.1093/oso/9780198794844.003.0013). Primary source, accessed 2026-12-27.

[^gomes-2020]: Gabriela Purri R. Gomes, Sydney Rubin, Leah I. Stein Duker, et al (2020). [Healing Spaces: Feasibility of a Multisensory Experience for Older Adults with Advanced Dementia and their Caregivers](https://arxiv.org/abs/2007.02083). Field study or report, accessed 2026-12-27.

[^curtsson-2021]: Fanny Curtsson (2021). [Designing an Augmented Reality Based Navigation Interface for Large Indoor Spaces (degree project, KTH)](https://www.diva-portal.org/smash/get/diva2:1588853/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
