# Starting the W-model

Testers join the requirements review, write test cases while each document is drafted, and count what that writing finds.

This page as Markdown: https://process-bible.koeda.me/start/w-model.md

This kit starts the [W-model](../processes/w-model.md) on one project: test work runs beside each development step. The page cites the sources. It builds on the [V-model](../processes/v-model.md), and you can start with one requirements review.

## Before you start

- The testers' hours during requirements and design are in the plan and in the estimate. Suzuki's account of a failed case had them in neither.
- A customer or product person can rewrite a requirement that nobody can test.
- **Our reading:** requirements hold reasonably well once agreed. The page reports that each change also changes the prepared test documents.
- **Our reading:** the person writing tests can ask questions of the document, and does not only copy its sentences.

## Smallest version

**Our reading:** this is the least we would call the model.

- A tester at the requirements review.
- System test cases written from requirements before design is finished.
- Integration and component test cases written at design and before programming.
- A list of what writing the tests found, with what changed.

## First day

**Our reading:** use one real requirements document.

1. Invite a tester to the next requirements review.
2. For each requirement, ask how a system test would show that it is met. Write the answer on the [test design sheet](w-model.md#file-test-design-sheetmd).
3. Put every requirement nobody can answer in the [findings log](w-model.md#file-findings-logmd), and rewrite it with the customer.
4. Add the testers' hours to the plan.

## First two weeks

**Our reading:** the order is ours.

1. Finish the system test cases, ordered by the risk of failure.
2. At the design review, write the integration test cases from the design.
3. Before programming, write the component test cases, and have a second person check the expected results.
4. Keep the findings log current, and count the findings that changed a document.
5. Show the count and the hours spent to whoever pays for them.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Test design sheet](w-model.md#file-test-design-sheetmd)
- [Findings log](w-model.md#file-findings-logmd)

## Signs it is working, signs it is not

**Our reading:** check these before programming starts.

| Working | Not working |
|---|---|
| Writing a test case raised a question about its document | No finding has ever come from writing tests |
| Test cases exist when programming starts | The second V is only on a slide |
| Test cases add conditions and expected results | Test cases are requirements pasted in |
| Testers' hours are in the estimate | Reviews become a sign-off in the last days of a stage |

## What to add next

- **Documents change often:** keep tests at the level that changes least, and review only the changed rows.
- **Releases come every day:** one pass is the wrong picture for many small ones. Apply the same questions to each story, for example with [example mapping](example-mapping.md).
- **Developers want tests while coding:** [Test-Driven Development](../processes/test-driven-development.md) is a developer technique and can sit beside this.

## Hand it to your agent

Save the two templates into `docs/w-model/` in your repository, then paste this to your coding agent.

```text
Start W-model test design for this repository. The templates are in
docs/w-model/: test-design-sheet.md and findings-log.md. If one is missing,
create it with: requirement, test condition, expected result, risk and level;
and a log of problems found in documents while writing tests.

1. Read the requirements or design documents. If there are none, use the README
   and say so at the top of the sheet. Do not derive expected results from the
   source code.
2. For each requirement, write how a system test would show that it is met, with
   a concrete input and expected result.
3. Where the document does not let you name an expected result, do not guess.
   Add a row to findings-log.md with a question for the author.
4. Order the sheet by risk and give one line of reason for each "high".
5. Do not change source code and do not ask me questions. End with the number of
   requirements read, test cases written and findings logged.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: findings-log.md

```markdown
# Findings from writing tests

| ID | Date | Document and place | Gap, ambiguity or contradiction | Question | What changed |
|---|---|---|---|---|---|
| F1 | TODO | | | | |

**Findings that changed a document:** TODO
**Hours spent on test design:** TODO
```

### File: test-design-sheet.md

```markdown
# Test design sheet

**Document tested:** TODO (name and version)
**Level:** TODO (system, integration or component)
**Writer:** TODO
**Expected results checked by:** TODO

| ID | Requirement or design item | Test condition and input | Expected result | Risk (high, medium, low) | Result |
|---|---|---|---|---|---|
| T1 | TODO | | | | |
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
