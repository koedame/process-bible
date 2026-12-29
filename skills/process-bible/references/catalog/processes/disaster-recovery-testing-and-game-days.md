# Disaster recovery testing and game days

`disaster-recovery-testing-and-game-days` · practice · Delivery and operations · also called DiRT, GameDay, Wheel of Misfortune

Rehearsing failures on purpose, in discussion or on running systems, to find out whether people and recovery steps work.

* This page as Markdown: https://process-bible.koeda.me/processes/disaster-recovery-testing-and-game-days.md
* Origin: NIST (guidance on exercises), Google (DiRT and Wheel of Misfortune, no single author established), 2006
* Starter kit: [Start disaster recovery drills](../kits/disaster-recovery-testing-and-game-days.md)
* With AI (no-change-reported): No source we read for this page says that AI changes how these exercises are run.

## Words used here

| Word | What it means here |
|---|---|
| Drill | **Our reading:** any of the rehearsals on this page, in discussion or on a running system. |
| Tabletop exercise | An exercise in discussion only: people talk through their roles and responses, and deploy no equipment.[^nist-800-84] |
| Functional exercise | An exercise in which staff carry out their duties in a simulated operational environment.[^nist-800-84] |
| Test | For NIST, a check of a system or component with measurable results, kept apart from exercises.[^nist-800-84] **Our reading:** Google's "Disaster Recovery Testing" uses the word for exercises too. |
| Role-play | A rehearsal with no effect on production.[^gc-dirt] **Our reading:** people describe what they would do. |
| After action report | The written record of an exercise and its results.[^nist-800-84] |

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

## How to adopt it

1. Start small, for example with a simple role-play.[^gc-dirt] A discussion-only exercise, which deploys no equipment, is another form.[^nist-800-84] Past postmortems supply scenarios.[^sre-workbook]
2. Write down the scenario, what you expect to be affected and how to roll the test back.[^gc-dirt]
3. Have people outside the organizing team review it, and ask for senior approval if production is at high risk.[^gc-dirt]
4. Agree that real emergencies take precedence, and how the exercise is announced.[^gc-dirt]
5. Hold a debrief, write an after action report and assign the actions.[^nist-800-84]
6. Test the fixes, then widen the scope.[^gc-dirt]
7. Repeat on a schedule and after changes to the organization or the plan.[^nist-800-84]

## How it goes wrong

- **No way back.** In Google's example, the engineers aborted the test and then failed to roll the change back.[^sre-emergency]
- **The incident process is skipped.** The same account says the incident process, put in place a few weeks earlier, was not followed, so not all services and customers were told.[^sre-emergency]
- **One-off event.** Google's workbook says drills are far more useful if they are run periodically.[^sre-workbook]
- **No follow-up.** The workbook calls examining the outcomes the most valuable part of a drill.[^sre-workbook]

## Problems it addresses

* `recovery-untested`: Google describes a test where flawed rollback procedures, never tried in a test environment, lengthened an outage, and it now requires testing them before large tests. (the proposer's own material)[^sre-emergency]
* `incidents-chaotic`: Google's workbook says drills let a team practice incident procedures when little is at stake, so that good habits form before a real emergency. (the proposer's own material)[^sre-workbook]
* `knowledge-silos`: Google says its DiRT exercises test resilience by disabling people who may hold undocumented knowledge. (the proposer's own material)[^gc-dirt]

## Problems it is named as not solving

* `failures-repeat`: **Our reading:** A drill shows a weakness. The weakness stays until someone does the follow-up work and tests the fix.

## The rows the chooser weighs

* Fits `work-type=maintenance-operations`: **Our reading:** The exercises rehearse the recovery of services that are already running.
* Fits `audit=traceability-required`: NIST guidance ties exercises to contingency plans and has them documented in an after action report. (the proposer's own material)[^nist-800-84]
* Strains `work-type=new-product`: **Our reading:** Before a system serves anyone, there is little production behavior to rehearse on.

## Relations

* this used-with [Chaos engineering](chaos-engineering.md): Both break things on purpose. Drills rehearse how people respond, and chaos experiments test a hypothesis about how a system behaves.
* this used-with [Blameless postmortem](blameless-postmortem.md): Google's SRE workbook says postmortems hold plenty of ideas for drills.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^sre-oncall]: Andrew Widdowson (n.d.). [Accelerating SREs to On-Call and Beyond (Site Reliability Engineering, chapter 28)](https://sre.google/sre-book/accelerating-sre-on-call/). Primary source, accessed 2026-12-27.

[^sre-emergency]: Corey Adam Baye (n.d.). [Emergency Response (Site Reliability Engineering, chapter 13)](https://sre.google/sre-book/emergency-response/). Primary source, accessed 2026-12-27.

[^sre-workbook]: Jennifer Mace, Jelena Oertel, Stephen Thorne, Arup Chakrabarti, Jian Ma, Jessie Yang (2018). [Incident Response (The Site Reliability Workbook, chapter 9)](https://sre.google/workbook/incident-response/). Primary source, accessed 2026-12-27.

[^gc-dirt]: Jesus Climent (2019). [Shrinking the time to mitigate production incidents](https://cloud.google.com/blog/products/management-tools/shrinking-the-time-to-mitigate-production-incidents). Primary source, accessed 2026-12-27.

[^nist-800-84]: National Institute of Standards and Technology (2006). [Guide to Test, Training, and Exercise Programs for IT Plans and Capabilities (NIST Special Publication 800-84)](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-84.pdf). Primary source, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
