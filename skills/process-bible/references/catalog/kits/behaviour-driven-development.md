# Start Behaviour-Driven Development

Talk one story through with three roles, write one agreed example as a scenario, then automate it and make it pass.

This page as Markdown: https://process-bible.koeda.me/start/behaviour-driven-development.md

This kit starts [Behaviour-Driven Development](../processes/behaviour-driven-development.md) (BDD) on one story. The reasons and the sources are on that page.

## Before you start

- A product owner, a developer and a tester can talk together. Cucumber's documentation advises at least these three.
- A story that is about to be built and has rules someone could misread.
- **Our reading:** the team already works in small increments. Cucumber presents BDD as an addition to that.

## Smallest version

Discovery: a short conversation about concrete examples before a story is built. Cucumber says formulation and automation bring little joy until discovery is mastered. **Our reading:** start there, and count it as BDD once an agreed example is written and automated.

## First day

**Our reading:** this order takes one example from talk to passing code.

1. Pick the story and invite the three roles.
2. Talk through it with [the discovery sheet](behaviour-driven-development.md#file-discovery-sheetmd). [Example Mapping](example-mapping.md) is one format for this talk.
3. Write one agreed example as a scenario from [the feature file](behaviour-driven-development/example.feature), in the words of the business. Let the whole team write while the style is new.
4. Automate it with the tool for your language, and see it fail.
5. Write the code that makes it pass, with lower-level tests inside as needed.

## First two weeks

**Our reading:** the order of these steps is ours. Where a step names a source, the point is theirs.

1. Hold the conversation just before each story is built, as Cucumber advises.
2. Write scenarios that describe behavior and leave out which buttons are clicked, as Cucumber advises. It allows step-by-step tests in some contexts.
3. Take one example at a time, and go back to the conversation when you need more information, as Cucumber describes.
4. Cucumber says a developer and a tester may later write the scenarios, if the product owner or a business representative reviews them actively.
5. From the start, merge duplicate scenarios and delete ones nobody reads.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Discovery sheet](behaviour-driven-development.md#file-discovery-sheetmd): rules, examples and open questions for one story.
- [Feature file](behaviour-driven-development/example.feature): one feature in Gherkin to overwrite with yours.

## Signs it is working, signs it is not

**Our reading:** look at the last five stories.

| Working | Not working |
|---|---|
| The conversation changes what gets built | Scenarios are written after the code |
| A business person can read a scenario and say whether it is right | Scenarios are scripts of clicks |
| All three roles add examples | One person writes them all |
| Failing scenarios are fixed the same day | The suite is often red and ignored |

## What to add next

Add one when you see the need.

- **Exploring finds what examples missed:** book time for [exploratory testing](exploratory-testing.md).
- **People want to read the scenarios as the description of the system:** organize them by behavior, as in [Specification by Example](../processes/specification-by-example.md).

## Hand it to your agent

Save the two templates into `docs/bdd/`, put the story in a file, then paste this. The people in the conversation still decide what is right.

```text
Draft material for a Behaviour-Driven Development conversation. The templates are in
docs/bdd/: discovery-sheet.md and example.feature. If one is missing, create it: a sheet with
Story, Rules with their Examples, Open questions and Decided; a Gherkin feature with one
scenario in Given, When, Then.

1. Find the story: the file I named, or else the story, issue or TODO files in the repository.
2. Write docs/bdd/<story-name>.md from the sheet. Mark every rule and example that the story
   does not state as "proposed". Where you cannot tell the expected outcome, write an open
   question and do not choose an answer.
3. Write docs/bdd/<story-name>.feature with scenarios only for rules the story states, in
   business terms, with no buttons, pages or code names.
4. Do not write step definitions or production code until a person has agreed the scenarios.
   Do not ask me questions. End with the questions a person must answer.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: discovery-sheet.md

```markdown
# Discovery sheet

Story: TODO
Present (product, development, testing): TODO

## Rules and examples

### Rule: TODO

- The one where TODO: given TODO, when TODO, then TODO

## Open questions

| Question | Who finds the answer | By when |
|---|---|---|
| | | |

## Decided

- Ready to build: yes / no
- The first example to automate: TODO
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
