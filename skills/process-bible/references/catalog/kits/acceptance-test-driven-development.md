# Start Acceptance Test-Driven Development

Before a story is built, customer, development and testing agree its acceptance tests, and it is done when they pass.

This page as Markdown: https://process-bible.koeda.me/start/acceptance-test-driven-development.md

This kit starts [Acceptance Test-Driven Development](../processes/acceptance-test-driven-development.md) (ATDD) on one story. The reasons and the sources are on that page.

## Before you start

- Someone who can speak for the customer and can be asked during the work.
- A story about to be built whose rules people already argue over.
- **Our reading:** the people who build it can change their plan when the conversation shows something new.

## Smallest version

**Our reading:** the three views agree the tests before the code, and the story is not done until they pass. The tests may be run by hand at first.

## First day

**Our reading:** this order gets one story's tests agreed before any code.

1. Pick the story and bring together customer, development and testing.
2. Have the customer say what problem it solves, the developer how it might be solved, and the tester ask "what about…".
3. For each rule that programmers might misunderstand, write a few concrete examples in [the acceptance test sheet](acceptance-test-driven-development.md#file-acceptance-testsmd), with the customer taking the lead. Shore and Warden advise this.
4. The customer agrees the list. Note what is left out.
5. Start building, with [test-driven development](test-driven-development.md) inside.

## First two weeks

**Our reading:** the order of these steps is ours. Where a step names a source, the point is theirs.

1. Agree tests for each story just before it is built.
2. Run them when the story is built, and count it complete only when they pass, which is [Extreme Programming](extreme-programming.md)'s rule.
3. Keep the passed tests and run them again before a release, as Extreme Programming does.
4. Automate below the screen where you can, and only the tests worth their upkeep. James Shore wrote in 2010 that in his experience the acceptance testing tools cost more than they were worth.
5. When a test must change, ask the customer before editing it.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Acceptance test sheet](acceptance-test-driven-development.md#file-acceptance-testsmd): the story, its rules, examples, results and who agreed.

## Signs it is working, signs it is not

**Our reading:** check these after three or four stories.

| Working | Not working |
|---|---|
| The customer changes an example before coding | Testers write the tests alone after coding |
| Examples describe business rules | Tests script the screen |
| "Done" means the tests passed | Stories are called done with tests pending |
| Automated tests are kept working | Test code is left to rot |

## What to add next

Add one when you see the need.

- **The conversations find too little:** structure them with [Example Mapping](example-mapping.md).
- **Old examples are the only description of the behavior:** keep them as documentation, as in [Specification by Example](specification-by-example.md).

## Hand it to your agent

Save the sheet as `docs/atdd/acceptance-tests.md`, put the story in a file, then paste this.

```text
Prepare acceptance tests for one story, for people to agree before any code. The template is
docs/atdd/acceptance-tests.md. If it is missing, create it with: Story, Problem it solves,
a table of tests (rule, given, when, then, result), "What about" questions, Out of scope and
Agreed by.

1. Find the story: the file I named, or else the story, issue or TODO files in the repository.
2. Write docs/atdd/<story-name>.md from the template. Fill in only rules the story or the code
   states, with where each comes from. Mark examples you made up as "proposed".
3. Under "What about", list the cases the story does not decide. Do not decide them.
4. Leave Result and Agreed by empty. Write no production code and no test code.
5. Do not ask me questions. End with what the customer has to decide.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: acceptance-tests.md

```markdown
# Acceptance tests

Story: TODO
Problem it solves (customer): TODO

| No. | Rule | Given | When | Then | Result |
|---|---|---|---|---|---|
| 1 | | | | | |

## What about (testing)

| Case | Decision |
|---|---|
| | |

## Out of scope

- TODO

## Agreed before building

Customer: TODO   Development: TODO   Testing: TODO   Date: TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
