---
type: Process
title: W-model
description: A variant of the V-model that runs testing as a second process beside development, so that each test is designed early and run after coding.
x-pb-id: w-model
x-pb-kind: lifecycle-model
x-pb-layer: whole-effort
x-pb-aliases: [Wモデル, W字モデル, W字型モデル]
x-pb-origin:
  by: [Paul Herzlich]
  year: 1993
  source: timeline
x-pb-relations:
  - to: v-model
    type: derived-from
    note: Spillner says the W-model is based on the V-model, and Kneuper calls the W-models variants of it.
  - to: test-driven-development
    type: confused-with
    note: An ITmedia glossary separates the two, since developers write test-first code while the W-model moves test engineers' work earlier.
x-pb-solves:
  - problem: defects-found-late
    how: Each development document is reviewed with testers when it is written, to find faults and inconsistencies early.
    evidence: origin
    source: spillner
  - problem: requirements-misread
    how: Testers ask whether each requirement can be measured and tested, and vague ones are made precise with the customer.
    evidence: reading
    source: spillner
  - problem: test-coverage-unknown
    how: Test cases, priorities and the coverage to reach are written down before the tests are run.
    evidence: reading
    source: spillner
x-pb-does-not-solve:
  - problem: plan-cannot-change
    how: Spillner lists as a drawback that test documents prepared early have to be adapted when requirements change.
    evidence: origin
    source: spillner
  - problem: late-integration
    how: Integration tests are designed early, but the parts are still put together after programming.
    evidence: reading
    source: spillner
x-pb-fit:
  - when: { requirements: fixed-upfront }
    effect: fits
    why: Test cases written from early documents stay valid when the documents hold.
    evidence: reading
  - when: { requirements: evolving }
    effect: strains
    why: Every changed, added or dropped requirement also changes the test documents prepared for it.
    evidence: origin
    source: spillner
  - when: { cost-of-late-change: high }
    effect: fits
    why: A review with testers can raise an untestable design before anyone has built it.
    evidence: reading
  - when: { audit: traceability-required }
    effect: fits
    why: Tests derived level by level from the development documents give a place to record which requirement each one checks.
    evidence: reading
  - when: { release-cadence: continuous }
    effect: strains
    why: The picture is one pass from requirements to system test, and a team that releases daily has many small passes at once.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: Spillner's 2002 paper predates coding agents and proposes nothing for them.
  source: spillner
x-pb-sources:
  - key: spillner
    title: "Management des Testprozesses von Anfang an: Das W-Modell"
    author: Andreas Spillner
    year: 2002
    url: https://dl.gi.de/server/api/core/bitstreams/e7bfdb42-3020-48c5-9306-a66f6ae586e6/content
    kind: primary
    accessed: 2026-12-27
  - key: timeline
    title: Software testing timeline
    author: Testing References
    year: n.d.
    url: https://www.testingreferences.com/testingtimeline.php
    kind: commentary
    accessed: 2026-12-27
  - key: christie
    title: The seductive and dangerous V model (2008)
    author: James Christie
    year: 2020
    url: https://clarotesting.wordpress.com/2020/06/01/the-seductive-and-dangerous-v-model/
    kind: commentary
    accessed: 2026-12-27
  - key: kneuper
    title: Die geschichtliche Entwicklung des V-Modells
    author: Ralf Kneuper
    year: 2018
    url: https://www.econstor.eu/handle/10419/229134
    kind: commentary
    accessed: 2026-12-27
  - key: itmedia
    title: Wモデル（だぶりゅーもでる）
    author: "@IT情報マネジメント編集部"
    year: 2011
    url: https://www.itmedia.co.jp/im/articles/1111/07/news202.html
    kind: commentary
    accessed: 2026-12-27
  - key: ipa
    title: ソフトウェアテスト見積りガイドブック〜品質要件に応じた見積りとは〜
    author: IPA Software Engineering Center
    year: 2008
    url: https://www.ipa.go.jp/archive/publish/qv6pgp0000000yho-att/000005132.pdf
    kind: field
    accessed: 2026-12-27
  - key: suzuki
    title: Wモデルとは何か
    author: Mikio Suzuki
    year: 2012
    url: https://jasst.jp/symposium/jasst12tokyo/pdf/D4-1.pdf
    kind: field
    accessed: 2026-12-27
  - key: panel
    title: JaSST'12 東京 Wモデルセッション 〜パネル形式の質疑応答〜
    author: [西康晴, 鈴木三紀夫, 秋山浩一, 吉澤智美]
    year: 2012
    url: https://jasst.jp/symposium/jasst12tokyo/pdf/D4-2.pdf
    kind: field
    accessed: 2026-12-27
  - key: konstantinou
    title: Can we find bugs using LLM-generated oracles?
    author: [Michael Konstantinou, Renzo Degiovanni, Mike Papadakis]
    year: 2026
    url: https://arxiv.org/abs/2410.21136
    kind: field
    accessed: 2026-12-27
x-pb-kit: w-model
x-pb-reviewed: 2026-12-27
---
The W-model is a variant of the [V-model](v-model.md) in which testing is a process of its own that runs beside development and starts when the project starts. In Andreas Spillner's form, everything that can be done for a test before running it should be done during the development step that the test will later check.[^spillner]

## At a glance

![W-model on a time axis: a development line and a testing line run side by side; each development document passes to the testers, who prepare its test, and nested arcs show system, integration and component tests waiting until after programming to run](w-model.svg)

The upper line is development and the lower line is testing, in Spillner's 2002 form. While requirements, system design and component specifications are written and reviewed, testers prepare the system, integration and component tests that match them. All preparation ends before the components are programmed. The arcs are the wait from a prepared test to its run: the component test waits least and the system test longest. When a test finds a failure, developers debug and change the code, and testers run tests again.[^spillner]

Records of use are thin. Spillner wrote in 2002 that the model was already used in training, consulting and development.[^spillner] A 2008 guidebook from Japan's Information-technology Promotion Agency (IPA) includes a case in which Nihon Unisys says it is working to promote W-model development, and reports no measured result of it.[^ipa]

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

## Where it comes from

Later accounts credit Paul Herzlich with the first W-model. A timeline of software testing says he introduced it in 1993, in a talk called "The Politics of Testing" at the first EuroSTAR conference in London, to address shortcomings of the V-model.[^timeline] A Japanese glossary by ITmedia says the same talk is regarded as the first description and calls Herzlich an analyst at Ovum, a British research firm.[^itmedia] Herzlich's part rests on such later accounts here, because we have not read the 1993 talk.

James Christie, writing on software testing, describes Herzlich's model this way. In his account, the lines between the two legs of the V, which he calls vague and ambiguous, give way to test work that runs alongside every development activity. The model also drops the assumption that each development stage needs its own test stage on the right.[^christie]

Spillner, then at Hochschule Bremen, set out his form in papers from 2000. In the 2002 German paper he writes that the V-model seems to start testing only after programming and does not show the preparation for it. He adds that the basic idea of his extension is not new, and that many extensions of the V-model point the same way. The paper does not name Herzlich.[^spillner]

In Japan, ITmedia wrote in 2011 that Spillner's model had drawn attention there and that research and practice had grown from around the middle of the 2000s.[^itmedia]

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

## How it goes wrong

- **Test cases are pasted from the requirements.** In Suzuki's second story, a second-year engineer wrote them that way, and Suzuki calls this an anti-pattern of the W-model.[^suzuki]
- **The testers' hours are missing from the estimate.** In that story they were not in the plan and the customer did not pay for them. The speaker says that adding them to the proposal would have lost the bid.[^suzuki]
- **Early testing turns into a late sign-off.** Christie warns that the W-model must not shrink to token reviews and sign-offs at the end of each stage. Under the V-model and the waterfall, he says, test managers are commonly asked to sign off within a few days what developers hope is a finished document. Such last-minute reviews do not count as early testing.[^christie]
- **Our reading:** the second V appears on a slide and the reviews do not change. The signs are that no test case exists when programming starts, or that writing one raises no question about its document.

## How to adopt it

**Our reading:** steps 1 to 5 are one way to bring testers in early, following the order of Spillner's form.[^spillner]

1. Invite a tester to the next requirements review.
2. For each requirement, ask how a system test would show that it is met. Rewrite with the customer what nobody can answer.
3. Write the system test cases then, and order them by the risk of failure.
4. Put the testers' hours for this into the plan and the estimate.
5. Do the same for integration tests at the design review, then for component tests before programming.
6. Count what writing the test cases found. A panel answer at a JaSST testing conference says this count is possible when test design follows the written requirements and the review uses the test specification. When the two are written together and shape each other, the answer says, defect fixes are hard to tell from trial-and-error changes.[^panel]

## How it relates

The [V-model](v-model.md) is the base: Spillner asks for it to be replaced, or at least extended, by the W-model.[^spillner] Christie suggests a test manager can lay Herzlich's W over a project that is committed to the V without appearing to do anything radical.[^christie]

[Test-Driven Development](test-driven-development.md) also puts tests before code. ITmedia points out that it is a technique developers use while implementing, which differs from moving part of the test engineers' work earlier.[^itmedia]

## What changes with AI

Spillner's 2002 paper predates coding agents.[^spillner]

- A preprint studied unit test oracles, the checks that decide whether a result is right, with four language models on 24 Java repositories. When asked to judge a correct assertion, all four models did worse if the code had been changed to contain a bug. The authors conclude that such approaches mainly capture what the code does rather than what it should do, and that every suggested oracle needs human inspection. Their tests of writing new assertions used correct code only.[^konstantinou]
- **Our reading:** the W-model's order helps here. Have the expected results written from the reviewed requirement or design before the code exists, and have a person check them. An agent that drafts tests after reading the code may copy its mistakes into the expected results.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^spillner]: Andreas Spillner (2002). [Management des Testprozesses von Anfang an: Das W-Modell](https://dl.gi.de/server/api/core/bitstreams/e7bfdb42-3020-48c5-9306-a66f6ae586e6/content). Primary source, accessed 2026-12-27.

[^timeline]: Testing References (n.d.). [Software testing timeline](https://www.testingreferences.com/testingtimeline.php). Commentary, accessed 2026-12-27.

[^christie]: James Christie (2020). [The seductive and dangerous V model (2008)](https://clarotesting.wordpress.com/2020/06/01/the-seductive-and-dangerous-v-model/). Commentary, accessed 2026-12-27.

[^kneuper]: Ralf Kneuper (2018). [Die geschichtliche Entwicklung des V-Modells](https://www.econstor.eu/handle/10419/229134). Commentary, accessed 2026-12-27.

[^itmedia]: @IT情報マネジメント編集部 (2011). [Wモデル（だぶりゅーもでる）](https://www.itmedia.co.jp/im/articles/1111/07/news202.html). Commentary, accessed 2026-12-27.

[^ipa]: IPA Software Engineering Center (2008). [ソフトウェアテスト見積りガイドブック〜品質要件に応じた見積りとは〜](https://www.ipa.go.jp/archive/publish/qv6pgp0000000yho-att/000005132.pdf). Field study or report, accessed 2026-12-27.

[^suzuki]: Mikio Suzuki (2012). [Wモデルとは何か](https://jasst.jp/symposium/jasst12tokyo/pdf/D4-1.pdf). Field study or report, accessed 2026-12-27.

[^panel]: 西康晴, 鈴木三紀夫, 秋山浩一, 吉澤智美 (2012). [JaSST'12 東京 Wモデルセッション 〜パネル形式の質疑応答〜](https://jasst.jp/symposium/jasst12tokyo/pdf/D4-2.pdf). Field study or report, accessed 2026-12-27.

[^konstantinou]: Michael Konstantinou, Renzo Degiovanni, Mike Papadakis (2026). [Can we find bugs using LLM-generated oracles?](https://arxiv.org/abs/2410.21136). Field study or report, accessed 2026-12-27.
