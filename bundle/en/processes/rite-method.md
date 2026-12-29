---
type: Process
title: RITE Method
description: A way of running a usability test in which the team changes the design as soon as a problem and its fix are clear, then tries the change on later participants.
x-pb-id: rite-method
x-pb-aliases: [Rapid Iterative Testing and Evaluation]
x-pb-kind: workflow
x-pb-layer: deciding-what
x-pb-origin:
  by: [Michael C. Medlock, Dennis Wixon, Mark Terrano, Ramon L. Romero, Bill Fulton]
  year: 2002
  source: medlock-2002
x-pb-relations:
  - to: design-sprint
    type: alternative-to
    note: "Our reading: both try a prototype on people, and RITE changes it between participants while the test is still running."
x-pb-solves:
  - problem: usability-problems-stay
    how: It sets aside time to fix before testing and checks each fix with later participants; its case study reports a fix for 30 of 31 problems found.
    evidence: origin
    source: medlock-2002
x-pb-does-not-solve:
  - problem: user-needs-unknown
    how: It tests whether people can do tasks the team listed beforehand, and does not study what work they have to do.
    evidence: reading
    source: medlock-2002
  - problem: building-unwanted-things
    how: A tutorial or screen that everyone can use may still belong to a product that few people want.
    evidence: reading
x-pb-fit:
  - when: { requirements: unknown }
    effect: strains
    why: The team and the usability engineer must agree before the test on the tasks every user has to be able to do.
    evidence: reading
    source: medlock-2002
  - when: { customer-access: milestones-only }
    effect: strains
    why: Every change needs further participants to check it, soon after it is made.
    evidence: reading
  - when: { who-writes-code: mostly-agents }
    effect: fits
    why: If agents shorten the time to change a prototype, a fix can more often be ready for the next participant.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The 2002 method predates current AI tools, and the published summary of Medlock's 2018 chapter on it mentions no AI step.
  source: medlock-2018
x-pb-sources:
  - key: medlock-2002
    title: Using the RITE method to improve products; a definition and a case study
    author: [Michael C. Medlock, Dennis Wixon, Mark Terrano, Ramon L. Romero, Bill Fulton]
    year: 2002
    url: https://web.archive.org/web/20101224030539id_/http://www.microsoft.com/playtest/Publications/Using%20the%20RITE%20Method%20to%20improve%20products.doc;%20a%20definition%20and%20a%20case%20study.doc
    kind: primary
    accessed: 2026-12-27
  - key: medlock-2005
    title: "The Rapid Iterative Test and Evaluation Method (chapter in Cost-Justifying Usability, Crossref record)"
    author: [Michael C. Medlock, Dennis Wixon, Mick McGee, Dan Welsh]
    year: 2005
    url: https://api.crossref.org/works/10.1016/b978-012095811-5/50017-1
    kind: primary
    accessed: 2026-12-27
  - key: medlock-2018
    title: "The Rapid Iterative Test and Evaluation Method (RITE) (chapter, Crossref record with abstract)"
    author: Michael C. Medlock
    year: 2018
    url: https://api.crossref.org/works/10.1093/oso/9780198794844.003.0013
    kind: primary
    accessed: 2026-12-27
  - key: gomes-2020
    title: "Healing Spaces: Feasibility of a Multisensory Experience for Older Adults with Advanced Dementia and their Caregivers"
    author: [Gabriela Purri R. Gomes, Sydney Rubin, Leah I. Stein Duker, et al.]
    year: 2020
    url: https://arxiv.org/abs/2007.02083
    kind: field
    accessed: 2026-12-27
  - key: curtsson-2021
    title: "Designing an Augmented Reality Based Navigation Interface for Large Indoor Spaces (degree project, KTH)"
    author: Fanny Curtsson
    year: 2021
    url: https://www.diva-portal.org/smash/get/diva2:1588853/FULLTEXT01.pdf
    kind: field
    accessed: 2026-12-27
  - key: ejike-2024
    title: Testing Digital Products the RITE Way (UXmatters)
    author: Jude Ejike
    year: 2024
    url: https://www.uxmatters.com/mt/archives/2024/11/testing-digital-products-the-rite-way.php
    kind: commentary
    accessed: 2026-12-27
  - key: uxagent-2025
    title: "UXAgent: An LLM Agent-Based Usability Testing Framework for Web Design (abstract)"
    author: [Yuxuan Lu, Bingsheng Yao, Hansu Gu, et al.]
    year: 2025
    url: https://arxiv.org/abs/2502.12561
    kind: field
    accessed: 2026-12-27
x-pb-kit: rite-method
x-pb-reviewed: 2026-12-27
---
RITE, short for Rapid Iterative Testing and Evaluation, is a usability test in which the team changes the design while the test is still running.[^medlock-2002] A change is made as soon as a problem is identified and its solution is clear, sometimes after one participant, and later participants show whether it worked.[^medlock-2002]

## At a glance

![Sixteen test sessions on a time axis with six revisions between them, each tried by the next participant; below, a test where changes come only after the last session](rite-method.svg)

Time runs from left to right, and each large dot is one participant. In the case study, the tutorial of the game Age of Empires II changed after participants 1, 2, 5, 8, 9 and 10.[^medlock-2002] Each short arc runs from a change to the first person who tries it. After the first session the team put trees in view and taught players to explore for more, and that problem did not return for the other 15 participants.[^medlock-2002] A new wording failed with participant 9, was changed again, and the problem was not seen in the next seven.[^medlock-2002] The lower row shows a conventional test, where the planned participants finish before the design changes.[^ejike-2024]

## Words used here

| Word | What it means here |
|---|---|
| Issue | A problem seen in a session, sorted by how clear its cause and solution are.[^medlock-2002] |
| Re-fix | Changing a fix again because a later participant showed that it did not work.[^medlock-2002] |
| Decision makers | The people on the development team who decide whether an issue warrants a change. They take part in the test, which is more than a commitment to attend and review.[^medlock-2002] |

## Where it comes from

Medlock and four co-authors defined the method in 2002.[^medlock-2002][^medlock-2005] Four of them worked at Microsoft or Microsoft Games Studios, and Mark Terrano was a game designer at Ensemble Studios.[^medlock-2002] They say the method is not new: practitioners were already using it, but it had not been formally defined.[^medlock-2002] In a quick survey at Microsoft and on a public mailing list, 33 of 39 respondents had used a similar method at least once.[^medlock-2002]

The authors write that work on sample size had traditionally asked how likely a test is to find a problem. They cared more about getting the team to fix problems and learning whether a fix had worked.[^medlock-2002] They name four reasons they meet that can explain why findings are not fixed: decision makers do not believe them, fixes compete with new features, feedback arrives late, and the team is unsure that a proposed fix will work.[^medlock-2002]

In 2005 Medlock and Wixon, with Mick McGee and Dan Welsh, wrote a book chapter on the method; we saw only its bibliographic record.[^medlock-2005] The abstract of Medlock's 2018 chapter says it covers the philosophy, definition and benefits, gives practical notes and returns to the original case study.[^medlock-2018]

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

## How it goes wrong

- **Changing before the issue or the fix is clear.** A poor fix can break something else. This happened a couple of times in the case study; to the authors' knowledge, they caught and fixed them.[^medlock-2002]
- **Too many changes at once.** When the experience gets worse, it may be hard to tell which change did it.[^medlock-2002]
- **Too few participants after the last change.** Without enough of them, nothing guarantees that the changes did better than the version tested before.[^medlock-2002]
- **The wrong participants.** The dementia care team tested with students, mostly graduate students in interactive media and games. It says this may have drawn time toward less relevant complaints and away from other issues. It still judged the study a valuable step.[^gomes-2020]
- **Our reading:** rounds that are really batches. A KTH degree project that says it used RITE ran three rounds of two people and changed the design between rounds.[^curtsson-2021] The mean System Usability Scale score of each pair rose from 80 in the first round to 96.25 in the third, with no comparison against another way of testing.[^curtsson-2021] A fix then waits for the whole round, so check which changes anyone tried afterwards.

## How to adopt it

The smallest version that is still RITE, following the 2002 paper:[^medlock-2002]

1. Agree the tasks every user must be able to do without exception, and define who the participants are.
2. Name a decision maker who attends each session, and keep developer time free for fixes.
3. After each participant, sort each issue: clear cause and quick fix; clear fix that takes longer; no obvious cause; or possibly caused by the test itself.
4. Fix the first kind before the next person. Start the second kind and use it when ready. Collect more data on the other two.
5. After the last change, keep testing with new participants until you are confident the fixes hold. The paper sets no fixed number and points to binomial probability tables.

**Our reading:** keep a short log with one line per change: what was seen, what changed, and how many later participants passed that point. Leave gaps between sessions that are long enough to make a fix.

## How it relates

**Our reading:** a [Design Sprint](design-sprint.md) builds a prototype one day and shows it to customers the next. A team with a few more days and someone to change the prototype could run that testing the RITE way.

## What changes with AI

The 2002 paper predates current AI tools, and the published abstract of the 2018 chapter mentions no AI step.[^medlock-2002][^medlock-2018]

A 2025 paper proposes simulating users with language-model agents so that researchers can revise a study design before testing with real people. Its abstract reports that five UX researchers praised the system's innovation and also had concerns about the future of such studies.[^uxagent-2025]

**Our reading:** coding agents and design tools can shorten the step between sessions, which is the step RITE depends on. That also makes it easy to change many things on weak evidence. Keep the paper's sorting step, limit what changes between two people, and have someone check the new version before the next session. Do not count a simulated user as the participant who confirms a fix.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^medlock-2002]: Michael C. Medlock, Dennis Wixon, Mark Terrano, Ramon L. Romero, Bill Fulton (2002). [Using the RITE method to improve products; a definition and a case study](https://web.archive.org/web/20101224030539id_/http://www.microsoft.com/playtest/Publications/Using%20the%20RITE%20Method%20to%20improve%20products.doc;%20a%20definition%20and%20a%20case%20study.doc). Primary source, accessed 2026-12-27.

[^medlock-2005]: Michael C. Medlock, Dennis Wixon, Mick McGee, Dan Welsh (2005). [The Rapid Iterative Test and Evaluation Method (chapter in Cost-Justifying Usability, Crossref record)](https://api.crossref.org/works/10.1016/b978-012095811-5/50017-1). Primary source, accessed 2026-12-27.

[^medlock-2018]: Michael C. Medlock (2018). [The Rapid Iterative Test and Evaluation Method (RITE) (chapter, Crossref record with abstract)](https://api.crossref.org/works/10.1093/oso/9780198794844.003.0013). Primary source, accessed 2026-12-27.

[^gomes-2020]: Gabriela Purri R. Gomes, Sydney Rubin, Leah I. Stein Duker, et al (2020). [Healing Spaces: Feasibility of a Multisensory Experience for Older Adults with Advanced Dementia and their Caregivers](https://arxiv.org/abs/2007.02083). Field study or report, accessed 2026-12-27.

[^curtsson-2021]: Fanny Curtsson (2021). [Designing an Augmented Reality Based Navigation Interface for Large Indoor Spaces (degree project, KTH)](https://www.diva-portal.org/smash/get/diva2:1588853/FULLTEXT01.pdf). Field study or report, accessed 2026-12-27.

[^ejike-2024]: Jude Ejike (2024). [Testing Digital Products the RITE Way (UXmatters)](https://www.uxmatters.com/mt/archives/2024/11/testing-digital-products-the-rite-way.php). Commentary, accessed 2026-12-27.

[^uxagent-2025]: Yuxuan Lu, Bingsheng Yao, Hansu Gu, et al (2025). [UXAgent: An LLM Agent-Based Usability Testing Framework for Web Design (abstract)](https://arxiv.org/abs/2502.12561). Field study or report, accessed 2026-12-27.
