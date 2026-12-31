# Starting Evolutionary Delivery (Evo)

A one-page set of measurable goals and budgets, then steps of a week or less that real stakeholders use, each measured before the next.

This page as Markdown: https://process-bible.koeda.me/start/evolutionary-delivery.md

This kit starts [Evolutionary Delivery](../processes/evolutionary-delivery.md), Tom Gilb's Evo, on one product. The page cites Gilb's 2008 slides and a company's field report.

## Before you start

- Stakeholders will use each step for real and tell you what happened.
- You can release safely every week or so, and take a change back.
- The page reports two prerequisites named by one adopter: an open architecture, and management support for changing the work process.
- **Our reading:** if requirements are stable and no early delivery is wanted, you gain little.

## Smallest version

**Our reading:** this is the least we would call Evo.

- A few critical goals, each with a scale of measure and a target level.
- Budgets for the scarcest resources.
- Small steps delivered to real stakeholders.
- A measurement after each step that picks the next one.

## First day

Steps 1 to 4 follow Tom Gilb's description of Evo. Doing them on the first day is our reading.

1. Gather the few most critical goals from the key stakeholders.
2. For each, write a scale of measure and the level you want to reach on the [goal page](evolutionary-delivery.md#file-goalsmd).
3. Set about four budgets, such as time, people and money, on the same page.
4. Agree the page with the stakeholders.

## First two weeks

**Our reading:** aim for two delivered steps.

1. Measure where each goal stands today.
2. Pick the next step by expected value for its cost, and plan only that step, on a [step sheet](evolutionary-delivery.md#file-stepmd).
3. Deliver it to real stakeholders in a week or less.
4. Measure and report, then adopt the change, abandon it, or run the cycle again.
5. Pick the second step. Run the tests of the first before you call it done.

Gilb's draft rules ask that a step planned above 5% of a budget be split, or else authorized by signature.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Goals and budgets](evolutionary-delivery.md#file-goalsmd)
- [Step sheet](evolutionary-delivery.md#file-stepmd)

## Signs it is working, signs it is not

**Our reading:** check these after four steps.

| Working | Not working |
|---|---|
| A goal's measured level has moved | No goal has been measured since the start |
| Stakeholders used a step and changed the plan | Steps are internal builds nobody uses |
| A step was dropped or changed because of its result | Every step is adopted whatever it shows |
| Testing happens inside the step | Testing is postponed to the next step |

## What to add next

- **Value does not fit a week:** slice the step smaller; see [user story mapping](user-story-mapping.md).
- **Code gets worse step by step:** add testing, review and design upkeep, which Evo does not specify.
- **A release is risky:** hide unfinished work behind [feature toggles](feature-toggles.md).

## Hand it to your agent

Save the two templates into `docs/evo/` in your repository, then paste this to your coding agent.

```text
Prepare Evolutionary Delivery (Evo) files for this repository. The templates are
in docs/evo/: goals.md and step.md. If one is missing, create it with: critical
goals each with a scale of measure, current and target level, and budgets; and
one small step with its expected effect, cost, delivery and measured result.

1. Read the README, the source tree, the tests, the release setup and any issue
   files.
2. In goals.md, propose up to five goals with a scale of measure and how to take
   the measurement here. Mark them "proposed". Leave target levels, budgets and
   stakeholders as TODO.
3. Fill "today" only with numbers you measured yourself, with the command.
4. Propose up to three first steps, each as a copy named step-<n>.md, saying how
   to deliver it and how to take it back.
5. Do not change source code. Do not ask me questions. End with a list of what a
   person has to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: goals.md

```markdown
# Goals and budgets

**Stakeholders who agreed:** TODO

| Goal | Scale of measure | How we measure it | Today | Target | Now |
|---|---|---|---|---|---|
| TODO | | | | | |

| Budget | Limit | Used |
|---|---|---|
| Calendar time | TODO | |
| People | TODO | |
| Money | TODO | |
| TODO | | |
```

### File: step.md

```markdown
# Step

**Change:** TODO
**Delivered to:** TODO (real stakeholders)
**Due:** TODO (a week or less)
**Cost against budget:** TODO (split or get a signature above 5% of a budget)
**How to take it back:** TODO

| Goal | Expected | Measured |
|---|---|---|
| TODO | | |

- [ ] Tests run before delivery
- [ ] Stakeholders used it

**Result:** TODO (adopt, abandon, or run again with other conditions)
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
