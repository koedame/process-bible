# Stage-Gate®

`stage-gate` · workflow · Steering and improving · also called phase-gate, gated development

A product development process in which work moves through stages and senior leaders decide at a gate before each one whether to fund it.

* This page as Markdown: https://process-bible.koeda.me/processes/stage-gate.md
* Origin: Robert G. Cooper, 1988
* Starter kit: [Start Stage-Gate®](../kits/stage-gate.md)
* With AI (no-change-reported): Cooper's overview does not say how AI changes the stages or gates.[^overview]

## Words used here

| Word | What it means here |
|---|---|
| Gate | A decision point before a stage, where the business chooses whether and how to go on investing.[^overview] **Our reading:** it is not a quality check that a phase is complete. |
| Gatekeepers | The predefined group of senior managers who own the resources the next stage needs, and who decide at the gate.[^overview] |
| Deliverables | What the project team brings to a gate to be judged.[^overview] |
| Hold | In the Department of Energy guide: pause a project that no longer seems to be needed but may be needed again.[^doe-2005] |
| Recycle | In the same guide: keep working in the current stage, because not all its goals are met and the project still looks promising.[^doe-2005] |

## What it solves

- **Spending that nobody reviews.** Gates are meant to be forward-looking meetings where resources are committed, not backward-looking status reviews.[^overview]
- **Too many weak projects.** A US Department of Energy program adopted gate reviews so that it could weed out poor projects and reassign their resources.[^doe-2005]
- **Large bets on thin information.** Investment rises from stage to stage, and the information behind each decision improves with it.[^overview]

## What it does not solve

- **Our reading:** it does not tell a team how to build. What happens inside a stage, from design to testing, needs its own methods.
- **Our reading:** a gate can only judge what it is shown. Cooper's overview asks for customer and user engagement in every stage,[^overview] but a team that skips it brings the gate only forecasts.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A new product with a launch | fits | The process is a roadmap from idea to launch.[^overview] |
| Changes are expensive late on | fits | Larger sums are released only after earlier stages have reported.[^overview] |
| Small maintenance requests | strains | **Our reading:** there is no large investment to stop or continue. |
| Release every day | strains | **Our reading:** a gate meeting adds a wait that the release pipeline does not have. |

## Strengths and weaknesses

- **Strength:** the outcomes are explicit. The Department of Energy guide lists pass, recycle, hold and stop, and says what each means.[^doe-2005]
- **Strength:** criteria can get stricter as a project advances, as that guide describes.[^doe-2005]
- **Our reading:** the gates need leaders who are willing to stop a project. Without that, the process adds documents and changes no decision.

The Cooper overview reports high adoption and shorter cycle times. It comes from the company that holds the US trademark, and this page has not checked the studies it cites.[^overview]

## How to adopt it

**Our reading:** steps 1 to 3 set up the process before the first project enters it, using the gates, gatekeepers and criteria described above.[^overview][^doe-2005]

1. Write down the stages for one type of project and what each gate must see.
2. Name the gatekeepers and give them the power to fund and to stop.
3. Set criteria before the work starts, and make them stricter at later gates.
4. Allow four answers: go, kill, hold and recycle.[^overview]
5. **Our reading:** size the process to the risk, with a shorter route for small work.

## How it goes wrong

- **Our reading:** the gate becomes a status report, and the meeting ends without a decision on people or money. Cooper's overview says a gate is where resources are committed and is not a status review.[^overview]
- **Our reading:** nothing is ever killed. If every project passes, the gates are only a schedule of meetings.
- **Our reading:** one set of gates is applied to every size of work. The overview describes its five-stage version as sized for major new products,[^overview] so a small change should not take the full route.

## Problems it addresses

* `investment-unchecked`: Every stage has to be funded again at a gate, with go, kill, hold or recycle as the typical answers. (the proposer's own material)[^overview]
* `big-risks-ignored`: Spending starts small and grows as the information gets better, so large sums wait until early doubts have been examined. (the proposer's own material)[^overview]

## Problems it is named as not solving

* `stakeholder-feedback-late`: **Our reading:** Cooper asks for customer work in every stage, but the gate decision itself puts no result in front of users.[^overview]

## The rows the chooser weighs

* Fits `work-type=new-product`: The process is described as a roadmap for taking a new product from idea to launch. (the proposer's own material)[^overview]
* Fits `cost-of-late-change=high`: Money is committed in steps, with a decision before each larger step. (the proposer's own material)[^overview]
* Strains `work-type=maintenance-operations`: **Our reading:** A queue of small fixes has no large investment to stop or continue.
* Strains `release-cadence=continuous`: **Our reading:** Waiting for a gate meeting slows work that could be released every day.

## Relations

* this confused-with [Waterfall model](waterfall-model.md): Both show phases in a row, but a Stage-Gate® gate is a funding decision and Cooper describes iteration inside and across stages.
* [GOV.UK Agile Delivery Phases](gov-uk-agile-delivery-phases.md) confused-with this: Both put decision points between stages, but a GOV.UK assessment checks a service against the Service Standard, and a Stage-Gate® gate decides whether to fund the next stage.
* [PRINCE2](prince2.md) confused-with this: Both stop at stage boundaries to decide on going on, but PRINCE2 manages any kind of project and the Stage-Gate® process manages new products.
* [Quality Function Deployment](quality-function-deployment.md) used-with this: Glenn Mazur describes fitting the tools of Comprehensive QFD into the activities of Cooper's Stage-Gate® process.
* [Set-based concurrent engineering](set-based-concurrent-engineering.md) used-with this: The six pilot cases Raudberget studied had all used phase-gate models.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^overview]: Robert G. Cooper (n.d.). [The Stage-Gate Model: An Overview](https://www.stage-gate.com/blog/the-stage-gate-model-an-overview/). Primary source, accessed 2026-12-27.

[^doe-2005]: U.S. Department of Energy, Office of the Biomass Program (2005). [Stage Gate Management in the Biomass Program (Revision 2)](https://www.energy.gov/sites/prod/files/2015/05/f22/stage_gate_management_guide.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
