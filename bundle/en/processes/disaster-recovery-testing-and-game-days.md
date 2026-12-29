---
type: Process
title: Disaster recovery testing and game days
description: Rehearsing failures on purpose, in discussion or on running systems, to find out whether people and recovery steps work.
x-pb-id: disaster-recovery-testing-and-game-days
x-pb-kind: practice
x-pb-layer: delivery-operations
x-pb-aliases:
  - DiRT
  - GameDay
  - Wheel of Misfortune
x-pb-origin:
  by:
    - NIST (guidance on exercises)
    - Google (DiRT and Wheel of Misfortune, no single author established)
  year: 2006
  source: nist-800-84
x-pb-relations:
  - to: chaos-engineering
    type: used-with
    note: Both break things on purpose. Drills rehearse how people respond, and chaos experiments test a hypothesis about how a system behaves.
  - to: blameless-postmortem
    type: used-with
    note: Google's SRE workbook says postmortems hold plenty of ideas for drills.
x-pb-solves:
  - problem: recovery-untested
    how: Google describes a test where flawed rollback procedures, never tried in a test environment, lengthened an outage, and it now requires testing them before large tests.
    evidence: origin
    source: sre-emergency
  - problem: incidents-chaotic
    how: Google's workbook says drills let a team practice incident procedures when little is at stake, so that good habits form before a real emergency.
    evidence: origin
    source: sre-workbook
  - problem: knowledge-silos
    how: Google says its DiRT exercises test resilience by disabling people who may hold undocumented knowledge.
    evidence: origin
    source: gc-dirt
x-pb-does-not-solve:
  - problem: failures-repeat
    how: A drill shows a weakness. The weakness stays until someone does the follow-up work and tests the fix.
    evidence: reading
x-pb-fit:
  - when: { work-type: maintenance-operations }
    effect: fits
    why: The exercises rehearse the recovery of services that are already running.
    evidence: reading
  - when: { audit: traceability-required }
    effect: fits
    why: NIST guidance ties exercises to contingency plans and has them documented in an after action report.
    evidence: origin
    source: nist-800-84
  - when: { work-type: new-product }
    effect: strains
    why: Before a system serves anyone, there is little production behavior to rehearse on.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: No source we read for this page says that AI changes how these exercises are run.
x-pb-sources:
  - key: sre-oncall
    title: "Accelerating SREs to On-Call and Beyond (Site Reliability Engineering, chapter 28)"
    author: Andrew Widdowson
    year: n.d.
    url: https://sre.google/sre-book/accelerating-sre-on-call/
    kind: primary
    accessed: 2026-12-27
  - key: sre-emergency
    title: "Emergency Response (Site Reliability Engineering, chapter 13)"
    author: Corey Adam Baye
    year: n.d.
    url: https://sre.google/sre-book/emergency-response/
    kind: primary
    accessed: 2026-12-27
  - key: sre-workbook
    title: Incident Response (The Site Reliability Workbook, chapter 9)
    author: [Jennifer Mace, Jelena Oertel, Stephen Thorne, Arup Chakrabarti, Jian Ma, Jessie Yang]
    year: 2018
    url: https://sre.google/workbook/incident-response/
    kind: primary
    accessed: 2026-12-27
  - key: gc-dirt
    title: Shrinking the time to mitigate production incidents
    author: Jesus Climent
    year: 2019
    url: https://cloud.google.com/blog/products/management-tools/shrinking-the-time-to-mitigate-production-incidents
    kind: primary
    accessed: 2026-12-27
  - key: nist-800-84
    title: "Guide to Test, Training, and Exercise Programs for IT Plans and Capabilities (NIST Special Publication 800-84)"
    author: National Institute of Standards and Technology
    year: 2006
    url: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-84.pdf
    kind: primary
    accessed: 2026-12-27
x-pb-kit: disaster-recovery-testing-and-game-days
x-pb-reviewed: 2026-12-27
---

Disaster recovery testing and game days are planned rehearsals of failure. A team walks through an emergency in discussion, or breaks something on purpose, and learns whether people and recovery steps work.

## At a glance

![Without drills a broken recovery step stays unseen until a real outage, while an approved drill finds it earlier, and the fix is made and tested again before the next outage](disaster-recovery-testing-and-game-days.svg)

Google runs a company-wide form called Disaster Recovery Testing, or DiRT: a controlled emergency that teams treat as real and review afterwards. Google's workbook says it does not actually affect customers,[^sre-workbook] while a 2019 Google post warns that DiRT, which works on production services, can cause accidental user-facing outages.[^gc-dirt] The figure follows one flaw with and without such a drill.

## Words used here

| Word | What it means here |
|---|---|
| Drill | **Our reading:** any of the rehearsals on this page, in discussion or on a running system. |
| Tabletop exercise | An exercise in discussion only: people talk through their roles and responses, and deploy no equipment.[^nist-800-84] |
| Functional exercise | An exercise in which staff carry out their duties in a simulated operational environment.[^nist-800-84] |
| Test | For NIST, a check of a system or component with measurable results, kept apart from exercises.[^nist-800-84] **Our reading:** Google's "Disaster Recovery Testing" uses the word for exercises too. |
| Role-play | A rehearsal with no effect on production.[^gc-dirt] **Our reading:** people describe what they would do. |
| After action report | The written record of an exercise and its results.[^nist-800-84] |

## Where it comes from

No source we opened names who first held such an exercise, and this page starts its dates from NIST's guidance of 2006. NIST Special Publication 800-84 describes exercises for information technology plans. A tabletop exercise is discussion only, and a functional exercise has staff carry out their duties in a simulated operational environment.[^nist-800-84] It keeps the word "test" for systems and components, and treats exercises separately.[^nist-800-84]

Google's SRE book describes two other forms. In "Wheel of Misfortune", also called "Walk the Plank", a game master presents an outage and two engineers say how they would respond.[^sre-oncall] In "Break Real Things", new engineers practice on an instance taken out of live traffic, or on a staging copy.[^sre-oncall] **Our reading:** "Game day" is another name for such rehearsals. None of the sources on this page defines it.

## What it solves

- It finds weaknesses and hidden dependencies on purpose. Google's engineers break their systems, watch how they fail and make changes so that the failures do not recur.[^sre-emergency]
- It tests recovery steps. Google's account of one test says flawed rollback procedures, never tried in a test environment, lengthened the outage.[^sre-emergency]
- It builds habits for incidents, because people practice the procedures before a real emergency.[^sre-workbook]
- Google says a DiRT exercise should also show whether people can organize themselves and use the processes already set up for emergencies.[^gc-dirt]

## What it does not solve

- **Our reading:** A drill shows a weakness and leaves the repair to follow-up work. Google says to check that a fix works by testing it.[^gc-dirt]
- A test can have effects that its reviewers did not foresee. Google's example was thoroughly reviewed and thought to be well scoped, yet the dependencies involved were not well enough understood.[^sre-emergency]
- A role-play has no effect on production.[^gc-dirt] **Our reading:** So it does not prove that real systems behave as described, and needs tests on running systems beside it.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Running services that need recovery | Fits | **Our reading:** The exercises rehearse the recovery of systems that people already depend on. |
| Plans that must be shown to work | Fits | NIST has exercises validate parts of a plan and records the results in an after action report.[^nist-800-84] |
| No dedicated disaster testing team | Fits | Google says its early form, a small set of theoretical tests by engineers, may be more practical for companies without such a team.[^gc-dirt] |
| New product with no users yet | Strains | **Our reading:** There is little production behavior to rehearse on. |
| No support from leadership | Strains | Google names getting leadership on board as one key to establishing DiRT.[^sre-workbook] |

## Strengths and weaknesses

### Strengths

- It can start small, with narrow questions such as what happens if access to one DNS server is lost.[^gc-dirt]
- A role-play lets people meet rare patterns without any effect on production.[^gc-dirt]
- Role-plays let engineers of different experience learn from each other. The SRE book says that at their best they become a weekly ritual.[^sre-oncall]

### Weaknesses

- Exercises on production can cause outages that users see, or lost revenue. Google's author judges that the learning justifies the cost in the long term, and that the disruption still needs weighing.[^gc-dirt]
- **Our reading:** scenarios, review and follow-up each need people's time.

## How it goes wrong

- **No way back.** In Google's example, the engineers aborted the test and then failed to roll the change back.[^sre-emergency]
- **The incident process is skipped.** The same account says the incident process, put in place a few weeks earlier, was not followed, so not all services and customers were told.[^sre-emergency]
- **One-off event.** Google's workbook says drills are far more useful if they are run periodically.[^sre-workbook]
- **No follow-up.** The workbook calls examining the outcomes the most valuable part of a drill.[^sre-workbook]

## How to adopt it

1. Start small, for example with a simple role-play.[^gc-dirt] A discussion-only exercise, which deploys no equipment, is another form.[^nist-800-84] Past postmortems supply scenarios.[^sre-workbook]
2. Write down the scenario, what you expect to be affected and how to roll the test back.[^gc-dirt]
3. Have people outside the organizing team review it, and ask for senior approval if production is at high risk.[^gc-dirt]
4. Agree that real emergencies take precedence, and how the exercise is announced.[^gc-dirt]
5. Hold a debrief, write an after action report and assign the actions.[^nist-800-84]
6. Test the fixes, then widen the scope.[^gc-dirt]
7. Repeat on a schedule and after changes to the organization or the plan.[^nist-800-84]

## How it relates

[Chaos engineering](chaos-engineering.md) also disturbs systems on purpose, and runs it as an experiment with a hypothesis. **Our reading:** A drill asks whether people and procedures cope, and an experiment asks whether the system keeps behaving normally.

Google suggests building drills from postmortems, which ties this practice to the blameless postmortem.[^sre-workbook]

## What changes with AI

**Our reading:** The sources on this page do not discuss AI. If an AI tool takes part in operations, its actions are one more thing a drill can rehearse.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^sre-oncall]: Andrew Widdowson (n.d.). [Accelerating SREs to On-Call and Beyond (Site Reliability Engineering, chapter 28)](https://sre.google/sre-book/accelerating-sre-on-call/). Primary source, accessed 2026-12-27.

[^sre-emergency]: Corey Adam Baye (n.d.). [Emergency Response (Site Reliability Engineering, chapter 13)](https://sre.google/sre-book/emergency-response/). Primary source, accessed 2026-12-27.

[^sre-workbook]: Jennifer Mace, Jelena Oertel, Stephen Thorne, Arup Chakrabarti, Jian Ma, Jessie Yang (2018). [Incident Response (The Site Reliability Workbook, chapter 9)](https://sre.google/workbook/incident-response/). Primary source, accessed 2026-12-27.

[^gc-dirt]: Jesus Climent (2019). [Shrinking the time to mitigate production incidents](https://cloud.google.com/blog/products/management-tools/shrinking-the-time-to-mitigate-production-incidents). Primary source, accessed 2026-12-27.

[^nist-800-84]: National Institute of Standards and Technology (2006). [Guide to Test, Training, and Exercise Programs for IT Plans and Capabilities (NIST Special Publication 800-84)](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-84.pdf). Primary source, accessed 2026-12-27.
