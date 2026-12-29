# W-model

`w-model` · lifecycle-model · The whole effort · also called Wモデル, W字モデル, W字型モデル

A variant of the V-model that runs testing as a second process beside development, so that each test is designed early and run after coding.

* This page as Markdown: https://process-bible.koeda.me/processes/w-model.md
* Origin: Paul Herzlich, 1993
* Starter kit: [Starting the W-model](../kits/w-model.md)
* With AI (no-change-reported): Spillner's 2002 paper predates coding agents and proposes nothing for them.[^spillner]

## What people mean by it

The name covers two drawings and a looser use. Ralf Kneuper's figure labels the four arms of Herzlich's form develop, verify results, build/integrate and perform test. It labels Spillner's develop, prepare tests, perform test and debug.[^kneuper] In a 2012 talk, Mikio Suzuki listed several definitions in use.[^suzuki]

| What "we use the W-model" can mean | How to tell | What to expect |
|---|---|---|
| Herzlich's form | Test work runs beside every development activity, including checks of its results | No need for each development stage to have its own test stage[^christie] |
| Spillner's form | Each document has tests prepared for it before programming | Preparation early, runs after programming[^spillner] |
| Testing moved earlier | Testers join the early steps, or test specifications are written at about the same time as design documents (our translation)[^suzuki] | **Our reading:** it may or may not include the preparation and reviews of either form. |

**Our reading:** ask which test cases existed when programming started, and what writing them changed in the requirements or design.

## Words used here

| Word | What it means here |
|---|---|
| Test | Here it covers preparing as well as running: what can be done before the run is done during the matching development step.[^spillner] |
| Debugging | Finding the cause of a failure, which is the developer's job and not the tester's. The fix and a rerun of the tests follow.[^spillner] |
| Component test | **Our reading:** the test of one component on its own. Many developers call it a unit test. |

## What it solves

- **Test design that starts after the code.** Spillner wants whatever a test needs before it runs to be prepared while the early development phases are still under way.[^spillner]
- **Requirements nobody can test.** In the requirements review, testers check that each requirement is measurable. A wording such as "respond quickly" (our translation) is not testable, and is made precise with the customer.[^spillner]
- **Designs that are costly to test.** Testers ask at the architecture review whether interfaces are precise enough to derive test cases, and whether a simpler architecture would cut the testing effort.[^spillner]
- **Testing and debugging treated as one job.** The right side separates the tester, who runs tests and records results, from the developer, who finds the cause and changes the code.[^spillner]
- **Test effort that is invisible in the plan.** Spillner argues that a second, parallel process makes the testing effort visible. His conclusion puts the effort often met in practice at 30 to 50%, while his abstract says testing relates to 30 to 40% of software activities.[^spillner]

## What it does not solve

- **Changing requirements.** Test documents have to follow each change. Spillner says this is somewhat offset because early discussion makes some unclear requirements precise enough that they no longer change.[^spillner]
- **Iteration.** The picture does not show it. Spillner suggests picturing one more W for each iteration, possibly overlapping in time.[^spillner]
- **The way back after a failure.** The drawing shows neither the many component and integration tests of a real system nor the return to programming, or to earlier documents, that a fault can force.[^spillner]
- **Our reading:** it does not integrate earlier. Spillner has testers ask early for precise interfaces and few dependencies between subsystems.[^spillner] Parts are still combined after they are programmed, so a team with painful integration needs a practice for that as well.
- **Our reading:** it fixes when to design tests and leaves the method to the team. Spillner tells testers to choose test methods, and the 2002 paper teaches none but points to two books on the test process.[^spillner] A test case that repeats the requirement finds little.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| Requirements hold once agreed | fits | **Our reading:** tests written early stay valid. |
| Requirements keep changing | strains | Each change also changes the prepared test documents.[^spillner] |
| Late changes are expensive | fits | **Our reading:** an untestable design is raised before it is built. |
| An audit asks what checks each requirement | fits | **Our reading:** each level of tests is derived from a named document. |
| Releases every day | strains | **Our reading:** one pass from requirements to system test is the wrong picture for many small ones. |
| Testers can only copy requirements into test cases | strains | Suzuki advises such a team not to adopt it.[^suzuki] |
| Nobody pays for testers during requirements | strains | In one account Suzuki gives, that time was not in the plan and the team carried the cost.[^suzuki] |

## Strengths and weaknesses

The IPA guidebook names merits that include finding defects early and gaining efficiency by running development and test design in parallel. It warns that a change of specification may widen the range of test documents to revisit, and that the test plan has to balance the workload of the development and test stages.[^ipa]

In the same book, the Nihon Unisys case argues that designing tests upstream can expose gaps, ambiguities and contradictions in requirements and design before any test is run. It gives no figures for this.[^ipa]

Suzuki's slides tell two stories from unnamed companies. In one, a team that started at requirements definition reports about 30% fewer bugs, unsure whether to call that a result. In the other, a team that also started there reports a failed project: no fewer bugs, double edits to documents when the specification changed, and higher cost.[^suzuki] **Our reading:** stories like these show that both results are possible. None of the sources on this page compares projects with and without the model.

## How to adopt it

**Our reading:** steps 1 to 5 are one way to bring testers in early, following the order of Spillner's form.[^spillner]

1. Invite a tester to the next requirements review.
2. For each requirement, ask how a system test would show that it is met. Rewrite with the customer what nobody can answer.
3. Write the system test cases then, and order them by the risk of failure.
4. Put the testers' hours for this into the plan and the estimate.
5. Do the same for integration tests at the design review, then for component tests before programming.
6. Count what writing the test cases found. A panel answer at a JaSST testing conference says this count is possible when test design follows the written requirements and the review uses the test specification. When the two are written together and shape each other, the answer says, defect fixes are hard to tell from trial-and-error changes.[^panel]

## How it goes wrong

- **Test cases are pasted from the requirements.** In Suzuki's second story, a second-year engineer wrote them that way, and Suzuki calls this an anti-pattern of the W-model.[^suzuki]
- **The testers' hours are missing from the estimate.** In that story they were not in the plan and the customer did not pay for them. The speaker says that adding them to the proposal would have lost the bid.[^suzuki]
- **Early testing turns into a late sign-off.** Christie warns that the W-model must not shrink to token reviews and sign-offs at the end of each stage. Under the V-model and the waterfall, he says, test managers are commonly asked to sign off within a few days what developers hope is a finished document. Such last-minute reviews do not count as early testing.[^christie]
- **Our reading:** the second V appears on a slide and the reviews do not change. The signs are that no test case exists when programming starts, or that writing one raises no question about its document.

## Problems it addresses

* `defects-found-late`: Each development document is reviewed with testers when it is written, to find faults and inconsistencies early. (the proposer's own material)[^spillner]
* `requirements-misread`: **Our reading:** Testers ask whether each requirement can be measured and tested, and vague ones are made precise with the customer.[^spillner]
* `test-coverage-unknown`: **Our reading:** Test cases, priorities and the coverage to reach are written down before the tests are run.[^spillner]

## Problems it is named as not solving

* `plan-cannot-change`: Spillner lists as a drawback that test documents prepared early have to be adapted when requirements change. (the proposer's own material)[^spillner]
* `late-integration`: **Our reading:** Integration tests are designed early, but the parts are still put together after programming.[^spillner]

## The rows the chooser weighs

* Fits `requirements=fixed-upfront`: **Our reading:** Test cases written from early documents stay valid when the documents hold.
* Strains `requirements=evolving`: Every changed, added or dropped requirement also changes the test documents prepared for it. (the proposer's own material)[^spillner]
* Fits `cost-of-late-change=high`: **Our reading:** A review with testers can raise an untestable design before anyone has built it.
* Fits `audit=traceability-required`: **Our reading:** Tests derived level by level from the development documents give a place to record which requirement each one checks.
* Strains `release-cadence=continuous`: **Our reading:** The picture is one pass from requirements to system test, and a team that releases daily has many small passes at once.

## Relations

* this derived-from [V-model (Vee model)](v-model.md): Spillner says the W-model is based on the V-model, and Kneuper calls the W-models variants of it.
* this confused-with [Test-Driven Development](test-driven-development.md): An ITmedia glossary separates the two, since developers write test-first code while the W-model moves test engineers' work earlier.

## Comparisons, combinations and tools

* Comparison: [Waterfall, V-model, W-model and Spiral](../compare/sequential-life-cycles.md)

## Sources

[^spillner]: Andreas Spillner (2002). [Management des Testprozesses von Anfang an: Das W-Modell](https://dl.gi.de/server/api/core/bitstreams/e7bfdb42-3020-48c5-9306-a66f6ae586e6/content). Primary source, accessed 2026-12-27.

[^christie]: James Christie (2020). [The seductive and dangerous V model (2008)](https://clarotesting.wordpress.com/2020/06/01/the-seductive-and-dangerous-v-model/). Commentary, accessed 2026-12-27.

[^kneuper]: Ralf Kneuper (2018). [Die geschichtliche Entwicklung des V-Modells](https://www.econstor.eu/handle/10419/229134). Commentary, accessed 2026-12-27.

[^ipa]: IPA Software Engineering Center (2008). [ソフトウェアテスト見積りガイドブック〜品質要件に応じた見積りとは〜](https://www.ipa.go.jp/archive/publish/qv6pgp0000000yho-att/000005132.pdf). Field study or report, accessed 2026-12-27.

[^suzuki]: Mikio Suzuki (2012). [Wモデルとは何か](https://jasst.jp/symposium/jasst12tokyo/pdf/D4-1.pdf). Field study or report, accessed 2026-12-27.

[^panel]: 西康晴, 鈴木三紀夫, 秋山浩一, 吉澤智美 (2012). [JaSST'12 東京 Wモデルセッション 〜パネル形式の質疑応答〜](https://jasst.jp/symposium/jasst12tokyo/pdf/D4-2.pdf). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
