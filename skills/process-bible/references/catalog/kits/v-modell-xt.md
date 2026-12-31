# Starting V-Modell XT

One project tailored with the project assistant, with its decision points, product owners, gate records and departures written down.

This page as Markdown: https://process-bible.koeda.me/start/v-modell-xt.md

This kit starts [V-Modell XT](../processes/v-modell-xt.md) on one project. It follows what the page reports from version 2.3 of the federal edition, V-Modell XT Bund, which is in German. The page cites the sources. Version 2.4 was released in May 2024, so check the current edition before you start.

## Before you start

- Decide which edition applies. The federal edition is written for federal authorities as clients and for development inside them. It leaves hardware development and pure contractor projects to the general V-Modell XT and its variants.
- Someone on the team reads German well enough to work with the federal edition.
- In the federal edition, have the project mandate, the economic-feasibility estimate and the information security checklist ready.
- **Our reading:** someone who has the authority to stop or repeat the project will attend the decision points. Without that person the gates cannot judge anything.
- **Our reading:** one small team building its own product will find the roles and gates expensive. Consider a lighter process first.

## Smallest version

**Our reading:** this is the least we would still call using the model.

- A tailored set of products, roles and flow, chosen by project type and project characteristics.
- Dated decision points, each with the products that must be finished.
- One responsible role for every product, and a named person for the independent checks.
- A written decision at each gate, and a list of departures from the model with their reasons.

## First day

1. Run the project assistant and choose the project type, its variant and the project characteristics. Note each choice in the [tailoring record](v-modell-xt.md#file-tailoring-recordmd).
2. Choose the execution strategy that the project type offers.
3. List the decision points it requires, in order, with a planned date for each, in the [gate plan](v-modell-xt.md#file-gate-planmd).
4. **Our reading:** for the first gate only, list its products in the [product list](v-modell-xt.md#file-product-listmd). Later gates can wait until the first one is passed.

## First two weeks

**Our reading:** the order is ours. Move on when a step is done, whatever the date.

1. Give each product of the first gate one responsible role and a person who fills it. Decide who does the independent checks.
2. Write the first products, and have their authors check them early. Add independent quality assurance where the model requires it.
3. Record each dropped product or activity, with its reason, in the tailoring record.
4. Hold the first decision point. Put the outcome in a [gate decision](v-modell-xt.md#file-gate-decisionmd): go on, repeat, restart or stop.
5. Where a client and a contractor run separate projects, agree the interface between them and the acceptance.
6. Plan the products of the next gate.

**Our reading:** before company-wide use, try the tailored model on one new project, and budget for training and help as well as for writing the process.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

These are our own working sheets. They do not replace the model's product descriptions, which the project assistant and the edition give you.

- [Tailoring record](v-modell-xt.md#file-tailoring-recordmd)
- [Gate plan](v-modell-xt.md#file-gate-planmd)
- [Product list](v-modell-xt.md#file-product-listmd)
- [Gate decision](v-modell-xt.md#file-gate-decisionmd)

## Signs it is working, signs it is not

**Our reading:** check these after the second gate.

| Working | Not working |
|---|---|
| A gate has at least once sent work back or changed the plan | Every gate is signed on its planned date whatever the state of the work |
| Each product has one role and a person in it | Products are owned by "the team" or by nobody |
| A dropped product has a reason someone can read | Products quietly stay empty |
| A new member finds terms and templates in one place | Client and contractor use different words for the same result |

## What to add next

- **Changes arrive all the time:** ask whether the project type allows the incremental or prototypical strategy, or ask the contractor for agile development.
- **The contractor works in sprints:** the federal edition includes a Scrum flow for steering a contractor's software development; see [Scrum](../processes/scrum.md).
- **The same choices repeat on every project:** keep your tailoring as a variant, and plan how you will merge later releases of the standard into it.

## Hand it to your agent

Save the four templates into `docs/v-modell/` in your repository, then paste this to your coding agent.

```text
Prepare V-Modell XT working sheets for this project. The templates are in
docs/v-modell/: tailoring-record.md, gate-plan.md, product-list.md and
gate-decision.md. If one is missing, create it with tables for: tailoring choices
and departures with reasons; decision points with date, products and decider;
products with one responsible role and a checker; one gate decision.

1. Read the README and any requirements, design, test or contract documents here.
2. In product-list.md, list documents and deliverables that already exist, with
   their paths. Call them "existing". Do not claim they are V-Modell XT products
   and do not invent official product or decision point names.
3. In tailoring-record.md, note facts from the repository that bear on the choice
   of project type. Leave the choice itself as TODO.
4. Leave roles, names, dates and gate decisions as TODO.
5. Do not ask me questions. End with a list of what a person has to decide or do
   outside the repository, including running the official project assistant.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: gate-decision.md

```markdown
# Gate decision

**Decision point:** TODO
**Date:** TODO
**Decided by:** TODO

## What was looked at

| Product | Version | Check result |
|---|---|---|
| TODO | | |

## Open risks and departures from plan

- TODO

## Decision

- [ ] Go on
- [ ] Go on with conditions: TODO (what, who, by when)
- [ ] Repeat the work before this gate
- [ ] Restart from an earlier gate: TODO
- [ ] Stop

**Reason:** TODO
```

### File: gate-plan.md

```markdown
# Gate plan

Use the names of the decision points that your tailoring gives.

| Order | Decision point | Planned date | Products that must be finished | Who decides | Outcome |
|---|---|---|---|---|---|
| 1 | TODO | TODO | TODO | TODO | open |
| 2 | TODO | TODO | TODO | TODO | open |
```

### File: product-list.md

```markdown
# Products

One responsible role for each product.

| Product | Responsible role | Person | Independent check by | Due at decision point | State |
|---|---|---|---|---|---|
| TODO | TODO | TODO | TODO or "not required" | TODO | not started |
```

### File: tailoring-record.md

```markdown
# Tailoring record

**Project:** TODO
**Edition and version used:** TODO (for example V-Modell XT Bund, with its version number)
**Done with:** TODO (project assistant version), on TODO (date), by TODO

## Choices

| Choice | Selected | Why |
|---|---|---|
| Project type | TODO | |
| Project type variant | TODO | |
| Project characteristics | TODO | |
| Execution strategy | TODO | |

## Departures from the model

| Date | Product or activity dropped or changed | Reason | Decided by |
|---|---|---|---|
| TODO | | | |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
