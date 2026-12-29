---
type: Process
title: Vibe coding
description: Building software by describing what you want to a model and running the result, without reading the code it writes.
x-pb-id: vibe-coding
x-pb-kind: practice
x-pb-layer: working-with-ai
x-pb-origin:
  by: [Andrej Karpathy]
  year: 2025
  source: karpathy-post
x-pb-relations: []
x-pb-solves:
  - problem: prototype-too-slow
    how: The person asks in plain language, and Karpathy reports building quick app demos of things he wanted to exist this way.
    evidence: origin
    source: karpathy-review
x-pb-does-not-solve:
  - problem: ai-code-unchecked
    how: Its defining habit is that the code goes unread, which Karpathy describes as forgetting that the code even exists.
    evidence: origin
    source: karpathy-post
  - problem: code-health-declines
    how: A review of practitioner accounts concludes that it accelerates prototyping at the cost of reliability and maintainability.
    evidence: field
    source: fawzy-2025
x-pb-fit:
  - when: { work-type: new-product }
    effect: fits
    why: A throwaway project that only its author runs loses little if the code is poor.
    evidence: reading
  - when: { work-type: ongoing-product }
    effect: strains
    why: Willison writes that for production code he will not commit what he could not explain to someone else.
    evidence: field
    source: willison-2025
  - when: { audit: traceability-required }
    effect: strains
    why: Unread changes leave nobody who can say why the code does what it does.
    evidence: reading
x-pb-ai-era:
  status: new
  summary: Karpathy named the practice in February 2025 and wrote that it was possible because the models were getting "too good".
  source: karpathy-post
x-pb-sources:
  - key: karpathy-post
    title: Post on X introducing the term "vibe coding"
    author: Andrej Karpathy
    year: 2025
    url: https://x.com/karpathy/status/1886192184808149383
    kind: primary
    accessed: 2026-12-27
  - key: karpathy-review
    title: 2025 LLM Year in Review
    author: Andrej Karpathy
    year: 2025
    url: https://karpathy.bearblog.dev/year-in-review-2025/
    kind: primary
    accessed: 2026-12-27
  - key: willison-2025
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
    kind: commentary
    accessed: 2026-12-27
  - key: fawzy-2025
    title: "Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review"
    author: [Ahmed Fawzy, Amjed Tahir, Kelly Blincoe]
    year: 2025
    url: https://arxiv.org/abs/2510.00328
    kind: field
    accessed: 2026-12-27
x-pb-kit:
  none: It is a habit of prompting and accepting that needs no setup beyond a coding tool.
x-pb-reviewed: 2026-12-27
---
Vibe coding is asking a model for software in plain language, accepting what it writes and judging it by running it. Andrej Karpathy, who named it, described it as giving in to the vibes and forgetting "that the code even exists", in the post that introduced the term.[^karpathy-post]

## At a glance

![Each request goes to the model and comes back as running software within a short loop, with no point where anyone reads the change, while a second row shows a reading step that stops a change](vibe-coding.svg)

The figure compares two loops. In the upper one the person describes, the model changes the code, the person runs it and pastes errors back, and accepts every change without reading the diffs.[^willison-2025] The lower one adds the step that Willison treats as the difference: reading and testing a change until you could explain it, which he says is no longer vibe coding.[^willison-2025]

## What people mean by it

In March 2025 Willison argued that the word was already being stretched to all AI-assisted programming. He reserves it for building software with a model without reviewing the code it writes.[^willison-2025]

| What "we vibe code" can mean | How to tell | What to expect |
|---|---|---|
| Building without reviewing the code | Changes are accepted unread and judged by running them | The practice this page describes[^willison-2025] |
| Any programming with a model's help | Someone reads and tests each change and could explain it | Willison says this is no longer vibe coding.[^willison-2025] |

**Our reading:** ask whether anyone read the last change before other people depended on it. If someone did, the advice on this page about unread code may not apply.

## Words used here

| Word | What it means here |
|---|---|
| Vibes | Karpathy's word in the post that named the practice: you give in to them and forget that the code exists.[^karpathy-post] **Our reading:** it means going by how the result feels when run. |
| Diffs | **Our reading:** the listings of lines a change adds and removes. Reading them is how a person sees what the model did. |
| Throwaway | **Our reading:** built to be discarded, so its inner quality matters little. |
| Vibe engineering | Willison's later name for accountable professional work with these tools.[^willison-engineering] He places it at the other end of the spectrum from vibe coding.[^willison-engineering] |

## Where it comes from

Karpathy described the practice in a post on X on 2 February 2025. He named a tool, Cursor Composer with a Sonnet model, and voice input, and said the models were getting "too good".[^karpathy-post] In a review of 2025 written that December, he says he coined the term in a passing post without expecting how far it would travel, and that it lets regular people program, and professionals write software that would otherwise never be written.[^karpathy-review]

## What it solves

- **Small ideas that were not worth the effort.** Karpathy writes that he asks for trivial things, such as halving the padding on a sidebar, because he is too lazy to find the code.[^karpathy-post]
- **Software nobody would have written.** He writes that code becomes free, short-lived and disposable.[^karpathy-review]
- **Building instinct.** Willison, who has published more than 80 experiments, writes that experienced developers can build intuition this way about what models can and cannot do.[^willison-2025]

## What it does not solve

- **Bugs the model cannot fix.** Karpathy writes that he then works around them or asks for random changes until they go away.[^karpathy-post]
- **Code you understand.** His post says the code grows beyond his usual comprehension.[^willison-2025]
- **Risks to other people.** Willison lists secrets, private data, load on other services and bills on paid APIs as reasons to stop and think, and advises asking someone experienced before sharing what you built.[^willison-2025]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A throwaway project for yourself | fits | Karpathy calls it not too bad for throwaway weekend projects.[^karpathy-post] |
| A low-stakes tool or prototype | fits | Willison names these as the cases where it is fine.[^willison-2025] |
| Production code in your repository | strains | Willison will not commit code he could not explain to someone else.[^willison-2025] |
| Secrets, personal data or metered services are involved | strains | Willison names each as a risk to check first.[^willison-2025] |
| An audit needs to trace why code does what it does | strains | **Our reading:** unread changes leave no one to answer. |

## Strengths and weaknesses

- **Strength:** a 2025 review of 101 practitioner sources argues that the practice lowers barriers and speeds up prototyping.[^fawzy-2025]
- **Weakness:** the same review reports that of 114 coded accounts of code quality, 78 (68%) called the code fast but flawed, and 22 (19%) fragile or error-prone.[^fawzy-2025]
- **Weakness:** of 132 coded accounts of quality practices, 48 (36%) described skipping quality assurance. The review counts accounts, not people, and its material is what practitioners chose to publish.[^fawzy-2025]

## How it goes wrong

- **Our reading:** code nobody read was acceptable for a weekend prototype, and the same code may now hold other people's data.
- **Success is judged by the absence of errors.** The review reports people relying on whether the code ran without errors.[^fawzy-2025]
- **Builders cannot debug.** It also describes a group who can create software but cannot fix it when it breaks.[^fawzy-2025]

## How to adopt it

1. Pick something where a failure costs little, and take more care if others will use it.[^willison-2025]
2. Take care with secrets and private data.[^willison-2025]
3. Be very careful with anything billed by usage. Willison reports horror stories from people who had set no billing limit.[^willison-2025]
4. Before anyone else depends on it, read it and test it. **Our reading:** treat that as a new project that starts from the prototype.

## How it relates

Willison later proposed the name "vibe engineering" to set accountable professional work apart from this. An update to that post says the name [Agentic engineering](agentic-engineering.md) was coming out on top.[^willison-engineering] The [Code-and-fix model](code-and-fix-model.md) is the older loop of writing code and then fixing it, and [AI pair programming](ai-pair-programming.md) is the neighbor where someone reads each change.

## What changes with AI

- In December 2025 Karpathy wrote that AI had that year crossed a threshold for building programs "simply via English", and that code was now free and discardable.[^karpathy-review]
- A study of 101 practitioner sources found the speed and quality trade-off in what people reported.[^fawzy-2025]
- **Our reading:** as models improve, you can build larger programs unread. Code that holds other people's data still needs reading.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^karpathy-post]: Andrej Karpathy (2025). [Post on X introducing the term "vibe coding"](https://x.com/karpathy/status/1886192184808149383). Primary source, accessed 2026-12-27.

[^karpathy-review]: Andrej Karpathy (2025). [2025 LLM Year in Review](https://karpathy.bearblog.dev/year-in-review-2025/). Primary source, accessed 2026-12-27.

[^willison-2025]: Simon Willison (2025). [Not all AI-assisted programming is vibe coding (but vibe coding rocks)](https://simonwillison.net/2025/Mar/19/vibe-coding/). Commentary, accessed 2026-12-27.

[^willison-engineering]: Simon Willison (2025). [Vibe engineering](https://simonwillison.net/2025/Oct/7/vibe-engineering/). Commentary, accessed 2026-12-27.

[^fawzy-2025]: Ahmed Fawzy, Amjed Tahir, Kelly Blincoe (2025). [Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review](https://arxiv.org/abs/2510.00328). Field study or report, accessed 2026-12-27.
