---
type: Process
title: ITIL
description: A framework for managing IT services, begun by the UK government, with named ways to handle incidents, problems, changes and capacity.
x-pb-id: itil
x-pb-kind: framework
x-pb-layer: delivery-operations
x-pb-aliases:
  - IT Infrastructure Library
x-pb-origin:
  by:
    - UK Central Computer and Telecommunications Agency
  year: 1980
  source: scheruhn-2007
x-pb-relations:
  - to: prince2
    type: confused-with
    note: Both belonged to the UK government's Best Management Practice portfolio. PRINCE2 is about managing projects and ITIL about IT services.
x-pb-solves:
  - problem: incidents-chaotic
    how: A UK government guide written in ITIL's language says who a customer contacts first and who is responsible for each incident.
    evidence: field
    source: psn-2015
  - problem: failures-repeat
    how: The same guide treats an incident that cannot be fixed at once, or is likely to recur, as a problem whose root cause the provider identifies or rules out as its own.
    evidence: field
    source: psn-2015
x-pb-does-not-solve:
  - problem: change-approval-slow
    how: DORA's research found that approval by people outside the team, such as a change advisory board, hurts delivery performance, and found no evidence that it lowers change failures. That DORA finding is about the approval gate, not ITIL as a whole.
    evidence: field
    source: dora-approval
x-pb-fit:
  - when: { team-count: many }
    effect: fits
    why: The government guide uses ITIL's terms to set out what organizations sharing a network should expect of one another.
    evidence: field
    source: psn-2015
  - when: { work-type: maintenance-operations }
    effect: fits
    why: The guide covers incidents, problems, changes and capacity of services that are being delivered.
    evidence: field
    source: psn-2015
  - when: { team-count: one }
    effect: strains
    why: Separate roles for authorizing and making changes are hard to fill with very few people.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: No source we read for this page reports how AI has changed the framework.
x-pb-sources:
  - key: scheruhn-2007
    title: "The Use of ITIL for Process Optimisation in the IT Service Centre of Harz University, exemplified in the Release Management Process"
    author:
      - Hans-Jürgen Scheruhn
      - Christian Reinboth
      - Thomas Habel
    year: 2007
    url: https://arxiv.org/abs/0705.2351
    kind: field
    accessed: 2026-12-27
  - key: gov-2012
    title: Statement on Best Management Practice
    author: Cabinet Office
    year: 2012
    url: https://www.gov.uk/government/news/statement-on-best-management-practice
    kind: primary
    accessed: 2026-12-27
  - key: gov-2013
    title: New deal will market government professional qualifications
    author: Cabinet Office
    year: 2013
    url: https://www.gov.uk/government/news/new-deal-will-market-government-professional-qualifications
    kind: primary
    accessed: 2026-12-27
  - key: gov-2021
    title: Sale of Cabinet Office Stake in Axelos Limited
    author: Cabinet Office
    year: 2021
    url: https://www.gov.uk/government/publications/sale-of-cabinet-office-stake-in-axelos-limited
    kind: primary
    accessed: 2026-12-27
  - key: psn-2015
    title: "Public Services Network (PSN) service management good practice"
    author: Cabinet Office
    year: 2015
    url: https://www.gov.uk/government/publications/public-services-network-psn-service-management-good-practice/service-management-good-practice
    kind: primary
    accessed: 2026-12-27
  - key: cook-2021
    title: Advantages, challenges, and success factors in implementing information technology infrastructure library
    author:
      - Alice E. Cook
      - Andrew S. Gann
      - Daniel A. Ray
      - Xihui Zhang
    year: 2021
    url: https://www.iacis.org/iis/2021/2_iis_2021_196-208.pdf
    kind: field
    accessed: 2026-12-27
  - key: dora-approval
    title: "DORA capabilities: Streamlining change approval"
    author: DORA
    year: 2025
    url: https://dora.dev/capabilities/streamlining-change-approval/
    kind: field
    accessed: 2026-12-27
x-pb-kit: itil
x-pb-reviewed: 2026-12-27
---

ITIL, the IT Infrastructure Library, is a framework of good practice for managing IT services. It began in the UK government and gives common names to work such as handling incidents, problems and changes.

This page rests on government documents and research about ITIL. We did not use the ITIL books or the current owner's site, so it does not describe the contents of the latest edition.

## At a glance

![A recurring incident is handed to problem work, the fix waits for a change authority and then a change window, and an emergency change may go around the authority](itil.svg)

A Cabinet Office guide advises organizations on a shared government network to use an IT service management framework such as ITIL. It writes its own expectations in ITIL's language.[^psn-2015] The figure follows that guide.

## Words used here

| Word | What it means here |
|---|---|
| Incident | An unplanned service event. The government guide counts those that affect more than one organization.[^psn-2015] |
| Problem | An incident that cannot be fixed at once, or is likely to recur.[^psn-2015] |
| Change authority | Who authorizes a change.[^psn-2015] **Our reading:** the guide's words do not require a board. |
| Change window | The time set aside for making the change. For critical services it is often outside working hours.[^psn-2015] |
| Back-out plan | What to do if the change is not successful.[^psn-2015] **Our reading:** many software teams call this a rollback plan. |
| Emergency change | A change that its owner may make without authorization, while doing everything possible to inform those affected.[^psn-2015] |

## Where it comes from

A 2007 paper says the British Central Computer and Telecommunications Agency developed ITIL for the UK government during the 1980s, and the Office of Government Commerce later made it widely available.[^scheruhn-2007] The year on this page stands for that decade.

By 2012 the Cabinet Office held ITIL in its Best Management Practice portfolio and called it a market-leading standard.[^gov-2012] In April 2013 it announced a joint venture with Capita to own and trade on the portfolio, which it said the Civil Service had developed. Capita was to own 51% and the government to keep 49%.[^gov-2013] In June 2021 it published a departmental minute giving notice of a contingent liability related to the sale of its stake in Axelos Limited.[^gov-2021] **Our reading:** Axelos is the joint venture announced in 2013.

## What it solves

The points below are how a Cabinet Office guide, in ITIL's terms, sets out the work.[^psn-2015]

- It gives customers and providers a common route: a customer contacts the service provider first, and the provider manages the matter under its service level agreement.[^psn-2015]
- It marks out unresolved and recurring failures. An incident is an unplanned service event, and it becomes a problem when it cannot be fixed at once or is likely to recur.[^psn-2015]
- It normally gives each change a named authority and owner, a window and a back-out plan.[^psn-2015]
- It includes forecasting and planning network capacity.[^psn-2015]

The guide defines these for events that affect more than one organization.[^psn-2015]

## What it does not solve

- It does not make external approval fast or safe. DORA's research found that approval by a change advisory board or senior manager hurt software delivery performance. It found no evidence that more formal external review went with fewer failed changes.[^dora-approval]
- It does not by itself bring in people outside IT. A review reports that ITIL gives no clear way to engage them.[^cook-2021]
- **Our reading:** a team still needs people with time to find causes, because ITIL only names the work.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Several organizations share a service | Fits | The government guide uses it to set what each may expect of the others.[^psn-2015] |
| Running services with agreed service levels | Fits | Incidents, problems, changes and capacity are managed against the agreements.[^psn-2015] |
| Weak support from senior management | Strains | A study that a review cites calls senior management support the most important requirement for success.[^cook-2021] |
| Frequent small releases | Strains | Heavy external approval tends to push teams toward larger, less frequent releases.[^dora-approval] **Our reading:** A team releasing often needs light change authority. |
| Very small team | Strains | **Our reading:** Separating the person who authorizes from the person who changes is hard with few people. |

## Strengths and weaknesses

### Strengths

- A review cites research that found a statistically significant relation between mature ITIL use and alignment of IT with the business.[^cook-2021] A relation does not show that ITIL caused it.
- Emergency changes have a stated path: the owner may proceed without authorization, and should do everything possible to inform those affected.[^psn-2015]

In one study of Norwegian organizations that the review cites, 67% of participants, who worked with ITIL daily, felt its effect on the organization was positive.[^cook-2021]

### Weaknesses

- Adoption takes training, time and much extra work, and employees often resist it.[^cook-2021]
- Logging cases in busy periods was found slow and bureaucratic in a study the review cites.[^cook-2021]

## How it goes wrong

- **Short-cutting the process.** In one study the review cites, customers often bypassed the new procedures by calling someone they knew in IT, because that got the problem fixed straight away.[^cook-2021]
- **Imposed from above.** Drawing on work on resistance to change from 1950 and 1962, the review says that pressing changes on staff, or leaving them out of how changes are made, demeans them.[^cook-2021]
- **A board as the error filter.** DORA says people far from a change may not understand its implications.[^dora-approval]
- **More process after failures.** DORA's analysis suggests that adding heavier approval after instability makes things worse.[^dora-approval]

## How to adopt it

1. Choose the matters to manage first, such as incidents and changes. **Our reading:** Starting with everything at once repeats the heavy adoption above.
2. Secure senior management support and train the people who will do the work.[^cook-2021]
3. Agree who authorizes and who carries out each kind of change, with a back-out plan.[^psn-2015]
4. Review changes by peers inside the team and let automated tests catch errors early, so that few changes need an outside approver.[^dora-approval]
5. Measure lead time and change fail rate, and improve the change process against them.[^dora-approval]

## How it relates

[PRINCE2](prince2.md), for managing projects, sat in the same government portfolio.[^gov-2013]

The government guide speaks of a change authority.[^psn-2015] **Our reading:** It does not mention a change advisory board, and this catalog has no page for the board. Under continuous delivery, DORA describes a continuing role for the board in notification, coordination and business trade-offs, away from detailed approval.[^dora-approval]

## What changes with AI

**Our reading:** The sources on this page do not address AI. More changes produced with AI assistants would press harder on any approval step that waits for a meeting.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^scheruhn-2007]: Hans-Jürgen Scheruhn, Christian Reinboth, Thomas Habel (2007). [The Use of ITIL for Process Optimisation in the IT Service Centre of Harz University, exemplified in the Release Management Process](https://arxiv.org/abs/0705.2351). Field study or report, accessed 2026-12-27.

[^gov-2012]: Cabinet Office (2012). [Statement on Best Management Practice](https://www.gov.uk/government/news/statement-on-best-management-practice). Primary source, accessed 2026-12-27.

[^gov-2013]: Cabinet Office (2013). [New deal will market government professional qualifications](https://www.gov.uk/government/news/new-deal-will-market-government-professional-qualifications). Primary source, accessed 2026-12-27.

[^gov-2021]: Cabinet Office (2021). [Sale of Cabinet Office Stake in Axelos Limited](https://www.gov.uk/government/publications/sale-of-cabinet-office-stake-in-axelos-limited). Primary source, accessed 2026-12-27.

[^psn-2015]: Cabinet Office (2015). [Public Services Network (PSN) service management good practice](https://www.gov.uk/government/publications/public-services-network-psn-service-management-good-practice/service-management-good-practice). Primary source, accessed 2026-12-27.

[^cook-2021]: Alice E. Cook, Andrew S. Gann, Daniel A. Ray, Xihui Zhang (2021). [Advantages, challenges, and success factors in implementing information technology infrastructure library](https://www.iacis.org/iis/2021/2_iis_2021_196-208.pdf). Field study or report, accessed 2026-12-27.

[^dora-approval]: DORA (2025). [DORA capabilities: Streamlining change approval](https://dora.dev/capabilities/streamlining-change-approval/). Field study or report, accessed 2026-12-27.
