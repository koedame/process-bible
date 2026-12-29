# Vibe coding

`vibe-coding` · practice · Working with AI agents

Building software by describing what you want to a model and running the result, without reading the code it writes.

* This page as Markdown: https://process-bible.koeda.me/processes/vibe-coding.md
* Origin: Andrej Karpathy, 2025
* Starter kit: nothing to start: It is a habit of prompting and accepting that needs no setup beyond a coding tool.
* With AI (new): Karpathy named the practice in February 2025 and wrote that it was possible because the models were getting "too good".[^karpathy-post]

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

## How to adopt it

1. Pick something where a failure costs little, and take more care if others will use it.[^willison-2025]
2. Take care with secrets and private data.[^willison-2025]
3. Be very careful with anything billed by usage. Willison reports horror stories from people who had set no billing limit.[^willison-2025]
4. Before anyone else depends on it, read it and test it. **Our reading:** treat that as a new project that starts from the prototype.

## How it goes wrong

- **Our reading:** code nobody read was acceptable for a weekend prototype, and the same code may now hold other people's data.
- **Success is judged by the absence of errors.** The review reports people relying on whether the code ran without errors.[^fawzy-2025]
- **Builders cannot debug.** It also describes a group who can create software but cannot fix it when it breaks.[^fawzy-2025]

## Problems it addresses

* `prototype-too-slow`: The person asks in plain language, and Karpathy reports building quick app demos of things he wanted to exist this way. (the proposer's own material)[^karpathy-review]

## Problems it is named as not solving

* `ai-code-unchecked`: Its defining habit is that the code goes unread, which Karpathy describes as forgetting that the code even exists. (the proposer's own material)[^karpathy-post]
* `code-health-declines`: A review of practitioner accounts concludes that it accelerates prototyping at the cost of reliability and maintainability. (a study or report)[^fawzy-2025]

## The rows the chooser weighs

* Fits `work-type=new-product`: **Our reading:** A throwaway project that only its author runs loses little if the code is poor.
* Strains `work-type=ongoing-product`: Willison writes that for production code he will not commit what he could not explain to someone else. (a study or report)[^willison-2025]
* Strains `audit=traceability-required`: **Our reading:** Unread changes leave nobody who can say why the code does what it does.

## Relations

* [Agentic engineering](agentic-engineering.md) reaction-to this: Willison proposed a name for accountable agent work because vibe coding meant fast, loose work.
* [AI pair programming](ai-pair-programming.md) confused-with this: Pairing as described here keeps a developer reading and checking each change.
* [BMad Method](bmad-method.md) reaction-to this: The proposer contrasts it with assistants that turn unstated assumptions into code.
* [Code-and-fix model](code-and-fix-model.md) confused-with this: Both go from a request to running code and then fix it; in this site's view vibe coding is that loop with a model writing the code.
* [Ralph loop](ralph-loop.md) confused-with this: Huntley calls it hands-off vibe coding, but adds specifications to steer it, and type checks and tests as back pressure.
* [Spec-driven development](spec-driven-development.md) reaction-to this: GitHub introduces its toolkit as an answer to vibe coding, which it says is less reliable for serious work.

## Comparisons, combinations and tools

* Comparison: [Vibe coding, spec-driven development and agentic engineering](../compare/ai-coding-approaches.md)

## Sources

[^karpathy-post]: Andrej Karpathy (2025). [Post on X introducing the term "vibe coding"](https://x.com/karpathy/status/1886192184808149383). Primary source, accessed 2026-12-27.

[^karpathy-review]: Andrej Karpathy (2025). [2025 LLM Year in Review](https://karpathy.bearblog.dev/year-in-review-2025/). Primary source, accessed 2026-12-27.

[^willison-2025]: Simon Willison (2025). [Not all AI-assisted programming is vibe coding (but vibe coding rocks)](https://simonwillison.net/2025/Mar/19/vibe-coding/). Commentary, accessed 2026-12-27.

[^willison-engineering]: Simon Willison (2025). [Vibe engineering](https://simonwillison.net/2025/Oct/7/vibe-engineering/). Commentary, accessed 2026-12-27.

[^fawzy-2025]: Ahmed Fawzy, Amjed Tahir, Kelly Blincoe (2025). [Vibe Coding in Practice: Motivations, Challenges, and a Future Outlook – a Grey Literature Review](https://arxiv.org/abs/2510.00328). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
