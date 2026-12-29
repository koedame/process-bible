---
type: Comparison
title: Vibe coding, spec-driven development and agentic engineering
description: The three differ in what a person reads before and after an agent writes the code, from nothing, to staged documents, to plans, diffs and tests.
x-pb-id: ai-coding-approaches
x-pb-items: [vibe-coding, spec-driven-development, agentic-engineering]
x-pb-sources:
  - key: willison-vibe
    title: Not all AI-assisted programming is vibe coding (but vibe coding rocks)
    author: Simon Willison
    year: 2025
    url: https://simonwillison.net/2025/Mar/19/vibe-coding/
    kind: commentary
    accessed: 2026-12-27
  - key: willison-engineering
    title: Vibe engineering
    author: Simon Willison
    year: 2025
    url: https://simonwillison.net/2025/Oct/7/vibe-engineering/
    kind: primary
    accessed: 2026-12-27
  - key: willison-guide
    title: What is agentic engineering? (Agentic Engineering Patterns)
    author: Simon Willison
    year: n.d.
    url: https://simonwillison.net/guides/agentic-engineering-patterns/what-is-agentic-engineering/
    kind: primary
    accessed: 2026-12-27
  - key: karpathy-ascent
    title: Sequoia Ascent 2026 summary
    author: Andrej Karpathy
    year: 2026
    url: https://karpathy.bearblog.dev/sequoia-ascent-2026/
    kind: primary
    accessed: 2026-12-27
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
  - key: fawzy-2025
    title: "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review"
    author: [Ahmed Fawzy, Amjed Tahir, Kelly Blincoe]
    year: 2025
    url: https://arxiv.org/abs/2510.00328
    kind: field
    accessed: 2026-12-27
  - key: huang-2025
    title: "Professional Software Developers Don’t Vibe, They Control: AI Agent Use for Coding in 2025"
    author: [Ruanqianqian Huang, Avery Reyna, Sorin Lerner, Haijun Xia, Brian Hempel]
    year: 2025
    url: https://arxiv.org/abs/2512.14012
    kind: field
    accessed: 2026-12-27
x-pb-reviewed: 2026-12-27
---
In [vibe coding](../processes/vibe-coding.md) you ask a model for software, accept what it writes without reading it and judge it by running it.[^willison-vibe] In [spec-driven development](../processes/spec-driven-development.md) you write a specification first and check each stage on the way to code.[^github-blog] In [agentic engineering](../processes/agentic-engineering.md) coding agents write and run the code, and a professional stays responsible for its quality.[^willison-guide][^karpathy-ascent] **Our reading:** choose by who has to answer for the code. If only you run it and can throw it away, vibe code. If others depend on it, work the agentic way, and add specification stages when the behavior has to be agreed before any code exists.

## At a glance

![One change drawn three times on the same stages. In vibe coding the first human check comes when the finished code is run. Spec-driven development checks a specification, a plan and tasks before code and then each change. Agentic engineering checks a plan before code, then the diff and tests, and writes the lesson into the instructions](ai-coding-approaches.svg)

**Our reading:** the three rows follow one example change, and the agent's writing is drawn equally long in each. A bar is something a person reads before work goes on. An arc runs from the request to the first such check, so its width shows how long a misunderstanding can travel. In the top row the person first judges the result by running it, and reads no change.[^willison-vibe] In the middle row the specification, plan and tasks are each checked before the next, and then each focused change is reviewed.[^github-blog] In the bottom row the person reviews a plan and then the diffs,[^karpathy-ascent] verifies the result and updates the instructions with what was learned.[^willison-guide] The time that reading takes is not drawn.

## Side by side

| Question | Vibe coding | Spec-driven development | Agentic engineering |
|---|---|---|---|
| What does the agent get? | A request in plain language, then the error messages.[^willison-vibe] | A specification, then a plan and a task list.[^github-blog] | A problem stated at the right level of detail, and the tools it needs.[^willison-guide] |
| What does a person read? | Not the diffs.[^willison-vibe] | Each written stage, then each focused change.[^github-blog] | The plan, then the diffs.[^karpathy-ascent] |
| What says a change is done? | You run it and paste errors back until you accept it.[^willison-vibe] | A person has validated the current task.[^github-blog] | The person has verified the result and iterated on it.[^willison-guide] Tests that the agent can run help with this.[^willison-engineering] |
| What carries over to the next change? | Code that can grow past what its author comprehends.[^willison-vibe] | The specification, meant as the source of truth for the agent.[^github-blog] | Updated instructions and tooling.[^willison-guide] |
| Where is it too heavy or too light? | Fine for throwaway and low-stakes work, not for code you could not explain to someone else.[^willison-vibe] | One account found it too heavy for a small bug and for a feature of 3 to 5 story points.[^bockeler-2025] | In a 2025 survey, 33 responses on small, simple tasks rated agents suited and 1 unsuited. For complex tasks the counts were 3 and 16.[^huang-2025] |
| What does it cost, or how does it go wrong? | A review of practitioner accounts describes people who can create software but cannot fix it.[^fawzy-2025] | A study of repositories using OpenSpec, another such tool, found specifications contradicted by later tests and code.[^mehboob-2026] | Willison spends a lot of time on code review, and finds several agents at once mentally exhausting.[^willison-engineering] |

## Which one to pick

- **Our reading:** pick vibe coding for a prototype or a tool only you use, with no secrets, personal data or metered service in it. Willison names throwaway and low-stakes projects as fine, and lists those risks as reasons to stop and think.[^willison-vibe]
- **Our reading:** pick agentic engineering as the default for code that other people depend on. It asks for someone who can judge a diff and for tests the agent can run. Without both, get them first.
- **Our reading:** add the specification stages for a new project or a new feature whose behavior can be written down, above all when a second person has to agree to it before code exists. GitHub names new projects and new features among the cases it suits.[^github-blog]
- **Our reading:** do not put a bug fix through specification stages. Böckeler compares one tool's workflow on a small bug to a sledgehammer used on a nut.[^bockeler-2025]
- **Our reading:** do not pick spec-driven development to get out of reading code. You read the documents and still review each change, and Böckeler writes that she would rather review code than the Markdown files she was given.[^bockeler-2025]

## How they relate

GitHub introduces its specification toolkit as an answer to vibe coding,[^github-blog] and Willison proposed a name for accountable agent work as the opposite end from it.[^willison-engineering] **Our reading:** the other two are not rivals. Spec-driven development fixes how the problem is stated and when it is checked, and agentic engineering fixes who answers for the result, so one change can follow both.

**Our reading:** a prototype can start as vibe coding and then be kept. Treat that moment as a new project that starts from the prototype, and read and test the code before anyone else depends on it.

## What the choice leaves open

- **Design mistakes.** Karpathy reports an agent matching Stripe purchases to Google accounts by email address, which a person had to catch.[^karpathy-ascent] **Our reading:** a check catches such a thing only if the person reading it knows the domain, under any of the three.
- **Our reading:** none of the three tells you what is worth building.
- **Our reading:** none of the sources cited here compares the three on the same work. The survey of developers leaned deliberately toward people positive about AI,[^huang-2025] and the specification study looked at another tool and not at the workflow GitHub describes.[^mehboob-2026]

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^willison-vibe]: Simon Willison (2025). [Not all AI-assisted programming is vibe coding (but vibe coding rocks)](https://simonwillison.net/2025/Mar/19/vibe-coding/). Commentary, accessed 2026-12-27.

[^willison-engineering]: Simon Willison (2025). [Vibe engineering](https://simonwillison.net/2025/Oct/7/vibe-engineering/). Primary source, accessed 2026-12-27.

[^willison-guide]: Simon Willison (n.d.). [What is agentic engineering? (Agentic Engineering Patterns)](https://simonwillison.net/guides/agentic-engineering-patterns/what-is-agentic-engineering/). Primary source, accessed 2026-12-27.

[^karpathy-ascent]: Andrej Karpathy (2026). [Sequoia Ascent 2026 summary](https://karpathy.bearblog.dev/sequoia-ascent-2026/). Primary source, accessed 2026-12-27.

[^github-blog]: Den Delimarsky (2025). [Spec-driven development with AI: Get started with a new open source toolkit](https://github.blog/ai-and-ml/generative-ai/spec-driven-development-with-ai-get-started-with-a-new-open-source-toolkit/). Primary source, accessed 2026-12-27.

[^bockeler-2025]: Birgitta Böckeler (2025). [Understanding Spec-Driven-Development: Kiro, spec-kit, and Tessl](https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html). Commentary, accessed 2026-12-27.

[^mehboob-2026]: Samra Mehboob, Yannic Noller (2026). [Spec Decay in OpenSpec: An Empirical Study of Spec–Code Contradictions](https://arxiv.org/abs/2612.40537). Field study or report, accessed 2026-12-27.

[^fawzy-2025]: Ahmed Fawzy, Amjed Tahir, Kelly Blincoe (2025). [Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review](https://arxiv.org/abs/2510.00328). Field study or report, accessed 2026-12-27.

[^huang-2025]: Ruanqianqian Huang, Avery Reyna, Sorin Lerner, Haijun Xia, Brian Hempel (2025). [Professional Software Developers Don’t Vibe, They Control: AI Agent Use for Coding in 2025](https://arxiv.org/abs/2512.14012). Field study or report, accessed 2026-12-27.
