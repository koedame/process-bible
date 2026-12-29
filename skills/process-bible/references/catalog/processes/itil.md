# ITIL

`itil` · framework · Delivery and operations · also called IT Infrastructure Library

A framework for managing IT services, begun by the UK government, with named ways to handle incidents, problems, changes and capacity.

* This page as Markdown: https://process-bible.koeda.me/processes/itil.md
* Origin: UK Central Computer and Telecommunications Agency, 1980
* Starter kit: [Start ITIL-style service management](../kits/itil.md)
* With AI (no-change-reported): No source we read for this page reports how AI has changed the framework.

## Words used here

| Word | What it means here |
|---|---|
| Incident | An unplanned service event. The government guide counts those that affect more than one organization.[^psn-2015] |
| Problem | An incident that cannot be fixed at once, or is likely to recur.[^psn-2015] |
| Change authority | Who authorizes a change.[^psn-2015] **Our reading:** the guide's words do not require a board. |
| Change window | The time set aside for making the change. For critical services it is often outside working hours.[^psn-2015] |
| Back-out plan | What to do if the change is not successful.[^psn-2015] **Our reading:** many software teams call this a rollback plan. |
| Emergency change | A change that its owner may make without authorization, while doing everything possible to inform those affected.[^psn-2015] |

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

## How to adopt it

1. Choose the matters to manage first, such as incidents and changes. **Our reading:** Starting with everything at once repeats the heavy adoption above.
2. Secure senior management support and train the people who will do the work.[^cook-2021]
3. Agree who authorizes and who carries out each kind of change, with a back-out plan.[^psn-2015]
4. Review changes by peers inside the team and let automated tests catch errors early, so that few changes need an outside approver.[^dora-approval]
5. Measure lead time and change fail rate, and improve the change process against them.[^dora-approval]

## How it goes wrong

- **Short-cutting the process.** In one study the review cites, customers often bypassed the new procedures by calling someone they knew in IT, because that got the problem fixed straight away.[^cook-2021]
- **Imposed from above.** Drawing on work on resistance to change from 1950 and 1962, the review says that pressing changes on staff, or leaving them out of how changes are made, demeans them.[^cook-2021]
- **A board as the error filter.** DORA says people far from a change may not understand its implications.[^dora-approval]
- **More process after failures.** DORA's analysis suggests that adding heavier approval after instability makes things worse.[^dora-approval]

## Problems it addresses

* `incidents-chaotic`: A UK government guide written in ITIL's language says who a customer contacts first and who is responsible for each incident. (a study or report)[^psn-2015]
* `failures-repeat`: The same guide treats an incident that cannot be fixed at once, or is likely to recur, as a problem whose root cause the provider identifies or rules out as its own. (a study or report)[^psn-2015]

## Problems it is named as not solving

* `change-approval-slow`: DORA's research found that approval by people outside the team, such as a change advisory board, hurts delivery performance, and found no evidence that it lowers change failures. That DORA finding is about the approval gate, not ITIL as a whole. (a study or report)[^dora-approval]

## The rows the chooser weighs

* Fits `team-count=many`: The government guide uses ITIL's terms to set out what organizations sharing a network should expect of one another. (a study or report)[^psn-2015]
* Fits `work-type=maintenance-operations`: The guide covers incidents, problems, changes and capacity of services that are being delivered. (a study or report)[^psn-2015]
* Strains `team-count=one`: **Our reading:** Separate roles for authorizing and making changes are hard to fill with very few people.

## Relations

* this confused-with [PRINCE2](prince2.md): Both belonged to the UK government's Best Management Practice portfolio. PRINCE2 is about managing projects and ITIL about IT services.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^psn-2015]: Cabinet Office (2015). [Public Services Network (PSN) service management good practice](https://www.gov.uk/government/publications/public-services-network-psn-service-management-good-practice/service-management-good-practice). Primary source, accessed 2026-12-27.

[^cook-2021]: Alice E. Cook, Andrew S. Gann, Daniel A. Ray, Xihui Zhang (2021). [Advantages, challenges, and success factors in implementing information technology infrastructure library](https://www.iacis.org/iis/2021/2_iis_2021_196-208.pdf). Field study or report, accessed 2026-12-27.

[^dora-approval]: DORA (2025). [DORA capabilities: Streamlining change approval](https://dora.dev/capabilities/streamlining-change-approval/). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
