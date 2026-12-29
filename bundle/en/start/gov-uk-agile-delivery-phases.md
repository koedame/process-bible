---
type: Starter Kit
title: Start a service with discovery, alpha, beta and live
description: A problem statement, a discovery that ends in a decision, a list of risky assumptions and a written verdict at each phase boundary.
x-pb-id: gov-uk-agile-delivery-phases
x-pb-process: gov-uk-agile-delivery-phases
x-pb-reviewed: 2026-12-27
---
This kit starts one service with the [GOV.UK agile delivery phases](../processes/gov-uk-agile-delivery-phases.md). The sources for what it says about the phases are cited on that page. A UK government team follows the Service Manual and its assessments; this kit does not replace them.

## Before you start

**Our reading:** do not start until these hold.

- The team can talk to users in every phase.
- Someone with the budget accepts that a phase may end with stopping.
- The deliverables are not yet fixed by a contract.

## Smallest version

**Our reading:** a discovery that studies the problem without building the service, an alpha that tests the riskiest assumptions with throwaway prototypes, a beta that starts with a few invited users, and a recorded decision between them.

## First day

**Our reading:** this order starts a discovery.

1. Write the problem, not the solution, in the [discovery plan](gov-uk-agile-delivery-phases/discovery.md). If you were handed a solution, question it first.
2. Set the goal of discovery and how success of the service would be measured.
3. List the users, the constraints and the policy or business intent you need to learn about.
4. Book the first conversations with users.
5. Name who decides at the end of discovery, and put a date on that decision. The manual gives no set length and says about 4 to 8 weeks is typical.

## First two weeks

**Our reading:** this is still discovery.

1. Talk to users and write what they are trying to achieve.
2. Map what happens today, with the other teams and services it touches.
3. Start the [assumption list](gov-uk-agile-delivery-phases/assumptions.md). It feeds alpha.
4. Do not start building the service.

When discovery ends, record the decision in the [phase decision](gov-uk-agile-delivery-phases/phase-decision.md): go on, stay or stop. The manual says stopping is not a failure if research shows it is best.

In alpha, test the riskiest assumptions with prototypes that the public cannot use, and only as complex as the test needs. In beta, invite a limited number of people first, and open to everyone after an assessment. Outside government, agree before alpha which people who are not on the team will review each boundary, and what they will look at.

## Templates

- [Discovery plan](gov-uk-agile-delivery-phases/discovery.md): the problem, the goal and what to learn.
- [Assumption list](gov-uk-agile-delivery-phases/assumptions.md): what could be wrong and how alpha will find out.
- [Phase decision](gov-uk-agile-delivery-phases/phase-decision.md): the evidence, the verdict and the fixes.

## Signs it is working, signs it is not

**Our reading:** check these at the first decision.

| Working | Not working |
|---|---|
| The problem statement changed after talking to users | Discovery confirms the solution chosen beforehand |
| Stopping was discussed as a real choice | The next phase was booked before the decision |
| Alpha tries more than one idea | The prototype is being prepared for production |
| Public beta has a date for its assessment | The service stays in beta |

## What to add next

**Our reading:** add these as the service grows.

- A plan in live for how to redirect users and protect their data if the service is retired.
- A roadmap shared with the teams of related services.
- Practices for the team's week, which the phase pages say little about.

## Hand it to your agent

Save the three templates into `docs/phases/` in your repository, then paste this to your coding agent.

```text
Set up phase working files for this service. The templates are in docs/phases/:
discovery.md, assumptions.md and phase-decision.md. If one is missing, create it:
a problem statement, goal and research questions; a table of assumptions with the
risk and the test; a record of a phase decision with evidence and verdict.

1. Read the README, any brief, plan, TODO or issue files.
2. In discovery.md state the problem from the user's side, using only what the
   files say. If they state a solution, record it under "Proposed solution, not
   yet tested". Leave unknowns as TODO.
3. In assumptions.md list assumptions that the files rely on, each with its
   source file. Rank them by how much fails if they are wrong, and give your
   reason. Mark the ranking "to confirm".
4. Leave phase-decision.md empty.
5. Do not write or change application code. Do not ask me questions and do not
   invent users, research results, dates or people. End with a list of what a
   person has to do, such as talking to users and naming who decides.
```
