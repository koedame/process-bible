# Start consumer-driven contract testing

Take one consumer and one provider, write down what the consumer reads, and make the provider's build check it.

This page as Markdown: https://process-bible.koeda.me/start/consumer-driven-contract-testing.md

This kit starts with plain files and Python's standard library, without a broker. The [contract testing page](../processes/consumer-driven-contract-testing.md) has the reasons, the sources and Pact.

## Before you start

- Two services that have broken each other, or a field nobody dares to remove.
- Teams that talk to each other. Pact's documentation lists poor communication and a public API with unknown consumers as poor cases.
- The provider can set up the data each case needs in a test.

## Smallest version

One consumer's expectations, checked automatically in the provider's build. Ian Robinson, who described the pattern, names unit tests run with each build as one form.

## First day

**Our reading:** the order and timing of these steps, and of the first two weeks, are ours. Where a step names a source, the point is theirs.

1. Pick one consumer and one provider that have broken each other before, and fill in [the agreement](consumer-driven-contract-testing.md#file-agreementmd).
2. In the consumer, list only what its code reads from each response.
3. Copy [the expectation file](consumer-driven-contract-testing/orders.json) into `contracts/` in the provider and replace its contents.
4. Copy [the provider test](consumer-driven-contract-testing/test_contracts.py) there too, and write `call()` for your service. A provider in another language can do the same in its own test framework.
5. Run `python3 -m unittest discover contracts` and add that command to the provider's build.

## First two weeks

Step 3 deals with a problem that Pact's documentation describes and answers with its pending pacts setting. The `contracts/pending/` folder and the other steps are our reading.

1. Remove or rename a field the consumer reads, on a throwaway branch, and check that the build fails.
2. When the consumer starts to read a new field, add it to the expectation in the same change.
3. A new expectation for a feature the provider lacks should not fail its build. Keep such files in `contracts/pending/`, which the test reports and skips.
4. Add the next consumer only after the first has caught or cleared a real change. Move to Pact when copying files between repositories hurts.

## Templates

The template files of the starter kits are released under the [MIT License](https://github.com/koedame/process-bible/blob/main/LICENSE). The text of the kit pages is licensed under CC BY 4.0.

- [Agreement](consumer-driven-contract-testing.md#file-agreementmd): who writes, where files live and how they change.
- [Expectation file](consumer-driven-contract-testing/orders.json): one request and the parts of the response the consumer reads.
- [Provider test](consumer-driven-contract-testing/test_contracts.py): checks status and field types; extra fields pass.

## Signs it is working, signs it is not

**Our reading:** the second column is where to look first.

| Working | Not working |
|---|---|
| A provider change fails the build and the two teams talk | Expectations list every field of the response |
| Unused fields are removed without fear | Someone deletes an expectation to turn the build green |
| Consumers update their file when their code changes | The provider's feature tests live in the consumer's files |

## What to add next

Pact publishes contracts to a broker and can check before a deployment that the version is verified against what runs there. Turn on its pending pacts so that new expectations do not break the provider's build.

## Hand it to your agent

Run this in the provider's repository. Save [the provider test](consumer-driven-contract-testing/test_contracts.py) as `contracts/test_contracts.py` first.

```text
Set up consumer-driven contract testing for this provider. Work only on files; do not push.

1. Find the endpoints this service offers and any code, fixtures or documents that show what a consumer reads from them.
2. For each consumer you can identify, write contracts/<consumer>-<case>.json with the keys consumer, request (method, path), response (status, body). In body, give one example value for each field the consumer actually reads, and no others. If you cannot tell which fields a consumer reads, do not guess: write the file under contracts/pending/ and say so.
3. Make contracts/test_contracts.py pass by implementing call(method, path), which must return (status, body) from the real handler with test data, without a network. If the file is missing, write it: load every contracts/*.json, compare the status, and check that each expected field is present with the same JSON type. Extra fields pass.
4. Run: python3 -m unittest discover contracts. If the service is not in Python, write the same check in its test framework.
5. Add that command to the CI configuration if there is one.
6. Do not ask me questions. End by listing the consumers you could not confirm and the teams I should ask.
```

## Template files

Each block below is one template file of this kit. Its heading gives the file name, and the file holds the lines between the fences, unchanged.

### File: agreement.md

```markdown
# Contract agreement: <consumer> and <provider>

- Consumer owner:
- Provider owner:
- Where expectation files live: `contracts/` in the provider repository.
- Who writes them: the consumer team, by pull request to the provider.
- What goes in: only the requests the consumer makes and the response fields its code reads.
- What stays out: tests of whether the provider does the right thing. Those belong to the provider.
- A failing contract: the provider does not release the change until both owners have agreed what to do.
- Deleting or loosening an expectation: needs the consumer owner's review.
- A new expectation the provider cannot meet yet: goes in `contracts/pending/`, and moves up when the feature ships.
```

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
