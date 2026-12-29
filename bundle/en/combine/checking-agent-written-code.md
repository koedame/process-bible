---
type: Combination
title: Spec-driven development with Test-Driven Development and code review
description: With an agent writing the code, the specification states the intent, tests check behavior as each piece is built, and a reviewer reads what neither of them checks.
x-pb-id: checking-agent-written-code
x-pb-items: [spec-driven-development, test-driven-development, code-review]
x-pb-verdict: works-together
x-pb-sources:
  - key: github-blog
    title: "Spec-driven development with AI: Get started with a new open source toolkit"
    author: Den Delimarsky
    year: 2025
    url: https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/
    kind: primary
    accessed: 2026-12-27
  - key: bockeler-2025
    title: "Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl"
    author: Birgitta Böckeler
    year: 2025
    url: https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html
    kind: commentary
    accessed: 2026-12-27
  - key: mehboob-2026
    title: "Spec Decay in OpenSpec: An Empirical Study of Spec–Code Contradictions"
    author: [Samra Mehboob, Yannic Noller]
    year: 2026
    url: https://arxiv.org/abs/2612.40537
    kind: field
    accessed: 2026-12-27
  - key: fowler-tdd
    title: Test Driven Development
    author: [Martin Fowler]
    year: 2023
    url: https://martinfowler.com/bliki/TestDrivenDevelopment.html
    kind: commentary
    accessed: 2026-12-27
  - key: willison-tdd
    title: Red/green TDD (Agentic Engineering Patterns)
    author: [Simon Willison]
    year: 2026
    url: https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/
    kind: commentary
    accessed: 2026-12-27
  - key: beck-2025
    title: "Augmented Coding: Beyond the Vibes (summary)"
    author: [Kent Beck]
    year: 2025
    url: https://kentbeck.com/summaries/augmented-coding-beyond-the-vibes/
    kind: field
    accessed: 2026-12-27
  - key: alonso-2026
    title: "TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis"
    author: [Pepe Alonso, Sergio Yovine, Victor A. Braberman]
    year: 2026
    url: https://arxiv.org/abs/2603.17973
    kind: field
    accessed: 2026-12-27
  - key: google-intro
    title: "Introduction"
    author: Google
    year: n.d.
    url: https://google.github.io/eng-practices/review/
    kind: primary
    accessed: 2026-12-27
  - key: google-looking
    title: What to look for in a code review
    author: Google
    year: n.d.
    url: https://google.github.io/eng-practices/review/reviewer/looking-for.html
    kind: primary
    accessed: 2026-12-27
  - key: google-small
    title: Small CLs
    author: Google
    year: n.d.
    url: https://google.github.io/eng-practices/review/developer/small-cls.html
    kind: primary
    accessed: 2026-12-27
  - key: bacchelli-2013
    title: Expectations, Outcomes, and Challenges of Modern Code Review
    author: [Alberto Bacchelli, Christian Bird]
    year: 2013
    url: https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ICSE202013-codereview.pdf
    kind: field
    accessed: 2026-12-27
  - key: dora-2026
    title: "Balancing AI tensions: Moving from AI adoption to effective SDLC use"
    author: [Jessica Baolin, Nathen Harvey]
    year: 2026
    url: https://dora.dev/insights/balancing-ai-tensions/
    kind: field
    accessed: 2026-12-27
x-pb-reviewed: 2026-12-27
---
[Spec-driven development](../processes/spec-driven-development.md) has people check a specification, a plan and a task list before an agent writes the code.[^github-blog] [Test-Driven Development](../processes/test-driven-development.md) (TDD) puts a failing test in front of each piece of code.[^fowler-tdd] [Code review](../processes/code-review.md) has someone other than the author examine the change.[^google-intro] **Our reading:** they work together, because each looks at a different thing: the intent, the behavior and the code. They do overlap where a finished change is checked, and the work of reading adds up, so decide who reads what before an agent starts.

## At a glance

![One feature on one time axis. The specification, plan and tasks are checked first. Then in each of three tasks, tests fail and pass in short cycles. At the end of each task, the specification workflow's check of the change and the code review fall at the same moment](checking-agent-written-code.svg)

**Our reading:** the three rows share one feature, split here into three tasks as an example. On the left only the specification workflow is at work, checking each written stage before the next.[^github-blog] Inside a task, TDD answers within one short cycle whether the code does what the test says.[^fowler-tdd] At the end of each task two checks land on the same change: the workflow's review of it,[^github-blog] and code review by a second person.[^google-intro] The shaded columns mark those moments.

## Who covers what

| Question | Spec-driven development | TDD | Code review |
|---|---|---|---|
| What is checked? | Each written stage, then each focused change.[^github-blog] | Whether the code does what the next test states.[^fowler-tdd] | The change, with its design, function, complexity and tests.[^google-intro] |
| Who or what answers? | The person directing the agent.[^github-blog] | **Our reading:** a test run, within seconds or minutes. | Someone other than the author.[^google-intro] |
| What does it leave behind? | A specification meant as the source of truth for the agent.[^github-blog] | A suite of tests that runs again on later changes.[^fowler-tdd] | Comments and a history of how the change evolved.[^bacchelli-2013] |
| What does it miss? | Whether the agent followed the specification: one trial saw it ignore notes about existing classes.[^bockeler-2025] | **Our reading:** a wrong requirement. A test written from it passes against wrong code. | Most serious defects: in a Microsoft study, 78 of 570 comments (14%) concerned defects.[^bacchelli-2013] |

## Where they overlap

- **The expected behavior is written twice.** The specification says how the code should behave,[^github-blog] and a test states the same thing in code.[^fowler-tdd] A study of repositories that use OpenSpec, another such tool, found specifications contradicted by later tests and code.[^mehboob-2026] **Our reading:** keep the specification for what and why, and let the tests be the record of exact behavior. A failing test gets noticed and a stale paragraph does not.
- **The task list and the test list.** The workflow breaks the work into tasks,[^github-blog] and TDD keeps a list of test cases.[^fowler-tdd] **Our reading:** keep both, one inside the other. A task says which piece to build, and its test list says which cases that piece must handle.
- **Two checks of one change.** The workflow asks a person to review each focused change,[^github-blog] and code review asks someone who did not write it.[^google-intro] **Our reading:** make it one review by a person who did not direct the agent, when you have a second person. On your own, the first check is what you have, and it is not a second pair of eyes.

## Where they pull apart

- **Reading adds up.** Böckeler found one tool's Markdown files verbose and repetitive and writes that she would rather review code.[^bockeler-2025] A DORA article reports that the reviewer is still expected to audit every line.[^dora-2026] Google's guide has reviewers check every line of human-written code assigned to them, and lets generated code be scanned at times.[^google-looking] **Our reading:** a reviewer who gets specification, tests and diff at once will skim one of them. Review the specification before the code exists, and keep each change small enough to read whole. Google calls 100 lines usually reasonable and 1,000 usually too large.[^google-small]
- **Up-front writing against one test at a time.** TDD adds a case found on the way to the list.[^fowler-tdd] **Our reading:** a specification approved before coding will miss such a case. Change the specification in the same change as the test, or the next agent run works from the old text.
- **The agent can edit its own judge.** The summary of a 2025 essay says Beck refused shortcuts such as disabled tests while an agent built a library under TDD.[^beck-2025] **Our reading:** the reviewer should read changes to tests first, and a removed or weakened test needs a stated reason.
- **Telling an agent to work test-first is not enough.** A 2026 benchmark study reports in its abstract that TDD instructions without the relevant tests named raised regressions from 6.08% to 9.94%, while a map of affected tests lowered them to 1.82%. It tested two open-weight models on subsets of SWE-bench Verified.[^alonso-2026] **Our reading:** tell the agent in each task which tests apply.

**Our reading:** none of the sources cited here studies the three together, so the case for the combination rests on what each one covers.

## How to start

1. Pick one feature. Write what it should do and why, and have it checked before asking for a plan.
2. Ask the agent for the test cases of the first task. Read the list, and add the cases you miss.
3. Have it write one test, run it and see it fail before it writes the code.
4. Keep each task's change small, with its tests.
5. Give the change to a second person, who reads the test changes first.
6. When a case appears that the specification lacks, update the specification in the same change.
7. After a few features, drop any document that nobody read.

Checking each stage follows GitHub's workflow.[^github-blog] Seeing the test fail first follows Willison's advice,[^willison-tdd] and keeping changes small with their tests follows Google's.[^google-small] The other steps are our reading.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^github-blog]: Den Delimarsky (2025). [Spec-driven development with AI: Get started with a new open source toolkit](https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/). Primary source, accessed 2026-12-27.

[^bockeler-2025]: Birgitta Böckeler (2025). [Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html). Commentary, accessed 2026-12-27.

[^mehboob-2026]: Samra Mehboob, Yannic Noller (2026). [Spec Decay in OpenSpec: An Empirical Study of Spec–Code Contradictions](https://arxiv.org/abs/2612.40537). Field study or report, accessed 2026-12-27.

[^fowler-tdd]: Martin Fowler (2023). [Test Driven Development](https://martinfowler.com/bliki/TestDrivenDevelopment.html). Commentary, accessed 2026-12-27.

[^willison-tdd]: Simon Willison (2026). [Red/green TDD (Agentic Engineering Patterns)](https://simonwillison.net/guides/agentic-engineering-patterns/red-green-tdd/). Commentary, accessed 2026-12-27.

[^beck-2025]: Kent Beck (2025). [Augmented Coding: Beyond the Vibes (summary)](https://kentbeck.com/summaries/augmented-coding-beyond-the-vibes/). Field study or report, accessed 2026-12-27.

[^alonso-2026]: Pepe Alonso, Sergio Yovine, Victor A. Braberman (2026). [TDAD: Test-Driven Agentic Development - Reducing Code Regressions in AI Coding Agents via Graph-Based Impact Analysis](https://arxiv.org/abs/2603.17973). Field study or report, accessed 2026-12-27.

[^google-intro]: Google (n.d.). [Introduction](https://google.github.io/eng-practices/review/). Primary source, accessed 2026-12-27.

[^google-looking]: Google (n.d.). [What to look for in a code review](https://google.github.io/eng-practices/review/reviewer/looking-for.html). Primary source, accessed 2026-12-27.

[^google-small]: Google (n.d.). [Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html). Primary source, accessed 2026-12-27.

[^bacchelli-2013]: Alberto Bacchelli, Christian Bird (2013). [Expectations, Outcomes, and Challenges of Modern Code Review](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ICSE202013-codereview.pdf). Field study or report, accessed 2026-12-27.

[^dora-2026]: Jessica Baolin, Nathen Harvey (2026). [Balancing AI tensions: Moving from AI adoption to effective SDLC use](https://dora.dev/insights/balancing-ai-tensions/). Field study or report, accessed 2026-12-27.
