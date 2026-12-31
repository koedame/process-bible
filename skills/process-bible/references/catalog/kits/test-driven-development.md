# Start Test-Driven Development

A test list, one failing test at a time, the least code that passes, then refactoring, on one module first.

This page as Markdown: https://process-bible.koeda.me/start/test-driven-development.md

This kit starts [Test-Driven Development](../processes/test-driven-development.md) (TDD) on one module. The reasons, the sources and the limits of the evidence are on that page.

## Before you start

Unless a sentence names a source, these conditions are our reading.

- A module whose behavior you can state as inputs and outputs. Leave screens, layout and code you are only exploring for later.
- A test runner that runs one test from the command line in seconds.
- Agreement that the first weeks may be slower. Managers in four industrial teams estimated that initial development took 15 to 35% longer.

## Smallest version

Write a test for the next piece of behavior, see it fail, write code until it passes, then refactor. These are the three steps Martin Fowler describes, with the failing run that shows the test can fail.

## First day

**Our reading:** this order gets the first few cycles done in a day.

1. Make the test runner run, and see one deliberately wrong assertion fail.
2. Pick one small task and write its cases in [the test list](test-driven-development.md#file-test-listmd).
3. Take one case you are confident of and can learn from, as Beck's 1999 article describes.
4. Write its test and run it. Read the failure message: it should fail for the reason you expect.
5. Write the least code that passes, run all tests, then refactor.
6. Commit, and take the next case. Add new cases to the list instead of coding them at once.

## First two weeks

**Our reading:** the order of these steps is ours. Where a step names a source, the point is theirs.

1. Use the cycle for new behavior and for each bug: first a test that reproduces it.
2. Keep cycles short and even. A study of 39 professionals associated quality and productivity with fine-grained, uniform cycles.
3. Run the whole suite on every change, or in a daily build, and keep it fast.
4. Pair for some of the work, and swap who writes the test.
5. After two weeks, note where writing the test first was hard, and decide which code stays outside.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Test list](test-driven-development.md#file-test-listmd): cases, the one in hand and what you noticed.
- [Agent instructions](test-driven-development.md#file-agent-instructionsmd): the cycle as rules for a coding agent.

## Signs it is working, signs it is not

**Our reading:** check these after two weeks.

| Working | Not working |
|---|---|
| Each new test was seen to fail | Tests are written after the code and pass at once |
| Refactoring happens in most sessions | The third step is skipped, which Fowler calls the most common mistake he hears of |
| The suite runs before every merge | Tests are skipped because they are slow |
| Tests assert what a caller can observe | Tests break whenever the inside changes |

## What to add next

Add one when you see the need.

- **The code is right and the requirement was wrong:** agree examples first, with [Behaviour-Driven Development](../processes/behaviour-driven-development.md) or [acceptance tests](../processes/acceptance-test-driven-development.md).
- **Failures show up only after merging:** run the suite with [Continuous Integration](../processes/continuous-integration.md).

## Hand it to your agent

Save [the agent instructions](test-driven-development.md#file-agent-instructionsmd) as `docs/tdd/agent-instructions.md`, then paste this.

```text
Set this repository up for Test-Driven Development. The rules are in
docs/tdd/agent-instructions.md. If it is missing, create it: keep a test list; take one case;
write its test and see it fail; write the least code that passes; refactor with all tests
passing; never delete, skip or weaken a test to get a pass.

1. Find how tests run here. If there is no test setup, create the smallest one for the language
   in the repository, using its built-in runner where it has one. If the repository has no code,
   use Python with unittest.
2. Add the rules to the instruction file you read at start (CLAUDE.md or AGENTS.md), with the
   real command that runs the tests. Create the file if there is none.
3. Create docs/tdd/test-list.md with the headings Task, To do, Now, Done and Noticed.
4. Run the tests and report the output. Do not write production code and do not ask me
   questions. End with what I have to decide, such as the first task.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: agent-instructions.md

```markdown
## Test-Driven Development

Run tests with: `TODO`

For every change in behavior:

1. Write the cases in the test list before writing code.
2. Take one case and write its test.
3. Run it and show that it fails, and why.
4. Write the least code that makes it pass.
5. Run all tests.
6. Refactor if the code can be made clearer, and run all tests again.
7. Add cases you notice to the list instead of coding them at once.

Do not delete, skip or weaken a test to get a pass. If a test seems wrong, stop and say why.
Keep a change in structure and a change in behavior in separate commits.
```

### File: test-list.md

```markdown
# Test list

Task: TODO (one sentence)

## To do

Write each case as input and expected result.

- [ ] empty input returns an empty result
- [ ] TODO

## Now

- TODO (one case only)

## Done

- [x] TODO

## Noticed

New cases, doubts and refactorings to come back to.

- TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
