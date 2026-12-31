# Start Cleanroom Software Engineering

One component with a stable specification, a usage model, reasoned verification by the developers and statistical testing by someone else.

This page as Markdown: https://process-bible.koeda.me/start/cleanroom-software-engineering.md

This kit tries [Cleanroom Software Engineering](../processes/cleanroom-software-engineering.md) on one component. The sources for what it says about Cleanroom are cited on that page.

## Before you start

**Our reading:** do not start until these hold.

- The component has a specification that can stay stable within an increment. The process requires stable specifications as its basis.
- Someone other than the developers can do the testing.
- A customer or user can say how the software will be used, and how often.
- The team accepts time for training. The authors say their form of verification is initially harder to teach than the axiomatic kind taught at universities.

## Smallest version

**Our reading:** a specification, an expected usage, increments that accumulate, developers who show by reasoning that a design meets its specification, and separate testers who draw cases from the usage. A certified figure needs a reliability growth model and enough failure data. Without them you can follow the practices, but do not quote a mean time to failure (MTTF).

## First day

**Our reading:** this order prepares the first increment.

1. Choose one component. Name the developers and the testers.
2. Write its specification: each input or state, and what the software must do then.
3. With the customer, fill in the [usage model](cleanroom-software-engineering.md#file-usage-modelmd).
4. Agree on the MTTF target, or write down that this trial measures failures without certifying anything.
5. Cut the work into increments in the [increment plan](cleanroom-software-engineering.md#file-increment-planmd). Each one adds to a system that runs.
6. Practise the [verification record](cleanroom-software-engineering.md#file-verification-recordmd) together on one small function.

## First two weeks

**Our reading:** work through one increment in this order, and keep the developers' tests until the team trusts its verification.

1. Developers design against the specification.
2. In a group inspection, the author states why each control structure does what the specification asks. Record it in the verification record.
3. Hand the increment to the testers. They draw test cases from the usage model, not from the code.
4. Testers record each failure and the usage time or number of cases before it.
5. Specification changes go to developers and testers on the same day.
6. Look at what the failures say about the process before starting the next increment.

A NASA report says the two teams need frequent communication, including about specification changes. NASA project teams whose developers could not compile reported much review time going into errors a compiler would have shown. A later project let developers compile before inspection.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Usage model](cleanroom-software-engineering.md#file-usage-modelmd): the uses and their probabilities.
- [Increment plan](cleanroom-software-engineering.md#file-increment-planmd): what each increment adds and who tests it.
- [Verification record](cleanroom-software-engineering.md#file-verification-recordmd): the argument for one design, and the verdict.

## Signs it is working, signs it is not

**Our reading:** check these after the first increment.

| Working | Not working |
|---|---|
| The author can say why the design meets the specification | Review is a nod and an approval |
| Testers choose cases from how the software is used | Testers read the code to choose cases |
| Failures lead to a change in how the team designs or reviews | Failures are only patched |
| Inspection time goes to logic | Inspection time goes to syntax |

## What to add next

**Our reading:** add these once one component works.

- A reliability growth model, so that failure data turns into a certified MTTF with its usage model attached.
- Formal [Fagan inspections](../processes/fagan-inspection.md), if the informal review misses faults.
- A second component, with the same separation of development and test.

## Hand it to your agent

Save the three templates into `docs/cleanroom/` in your repository, then paste this to your coding agent.

```text
Prepare a Cleanroom trial for one component of this repository. The templates are
in docs/cleanroom/: usage-model.md, increment-plan.md and verification-record.md.
If one is missing, create it: a table of uses with probabilities; a table of
increments with what each adds and who tests it; a record per function of the
specification, the argument and the verdict.

1. Read the README, the source tree and any specification or design files.
2. Pick the smallest component that has a written specification. If none has
   one, pick a small component and write docs/cleanroom/specification.md from
   its documented behaviour, marking every line "to confirm".
3. In usage-model.md list the uses of that component that the files show. Leave
   every probability as TODO unless a file gives real usage figures.
4. In increment-plan.md propose two or three increments, each of which runs when
   added to the ones before. Leave developer and tester names as TODO.
5. Copy verification-record.md to docs/cleanroom/verification/ for one function
   and fill in the specification and your argument. Leave the verdict as TODO:
   a person decides it.
6. Do not change source code, do not delete tests and do not state any
   reliability figure. Do not ask me questions. End with a list of what a person
   has to decide, including the MTTF target and the tester.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: increment-plan.md

```markdown
# Increment plan

Every increment runs together with the ones before it.

| Increment | Adds (specification items) | Developers | Testers | Handed over | Failures found | What we change next |
|---|---|---|---|---|---|---|
| 1 | TODO | TODO | TODO | TODO | | |
| 2 | TODO | TODO | TODO | TODO | | |
```

### File: usage-model.md

```markdown
# Usage model

Component: TODO
Agreed with (customer or user): TODO
Target mean time to failure: TODO, or "not certified in this trial"

The probabilities in each state add up to 1. Testers draw test cases in these proportions.

| State the user is in | Next action | Probability | Where the number comes from | Expected result |
|---|---|---|---|---|
| Start | TODO | TODO | TODO | TODO |
```

### File: verification-record.md

```markdown
# Verification record

Function: TODO
Author: TODO
Inspectors: TODO

## Specification

For which inputs, what must be true afterwards: TODO

## Argument

Answer for each part of the design, in the order the code runs.

| Part | Question | Argument |
|---|---|---|
| Sequence | Do the steps, one after the other, produce the required result? | TODO |
| Branch | For each condition, true and false, is the result right? Do the conditions cover every input? | TODO |
| Loop | Does it always end? Does one more pass keep what was true before it? | TODO |
| Boundary | Empty, first, last, largest and invalid input: is each specified and handled? | TODO |

## Verdict

- [ ] The group agrees that the design meets the specification.
- [ ] Changes needed: TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
