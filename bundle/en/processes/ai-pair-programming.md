---
type: Process
title: AI pair programming
description: A developer and an AI coding assistant work on the same code in turns, with the developer steering and checking what the assistant proposes.
x-pb-id: ai-pair-programming
x-pb-kind: practice
x-pb-layer: working-with-ai
x-pb-aliases: [pAIr programming]
x-pb-origin:
  by: [GitHub]
  year: 2021
  source: github-2021
x-pb-relations:
  - to: pair-programming
    type: derived-from
    note: It borrows the name and the idea of a second mind at the keyboard, and a 2023 memo argues that it delivers only part of what two people pairing get.
  - to: test-driven-development
    type: used-with
    note: A Thoughtworks team reports using Copilot inside the test, code and refactor cycle, with the tests checking what it wrote.
  - to: vibe-coding
    type: confused-with
    note: Pairing as described here keeps a developer reading and checking each change.
x-pb-solves:
  - problem: agent-misses-intent
    how: Aider recommends agreeing on an approach in a mode that cannot edit files before telling the assistant to go ahead.
    evidence: field
    source: aider-modes
  - problem: ai-code-unchecked
    how: GitHub's guidance asks the developer to understand, review and test a suggestion before using it.
    evidence: origin
    source: copilot-best
x-pb-does-not-solve:
  - problem: knowledge-silos
    how: An assistant cannot pass on team knowledge that nobody wrote down, or build shared ownership among people.
    evidence: field
    source: bockeler-2023
  - problem: code-health-declines
    how: A practitioner reports duplicate and overly complex code from agentic assistants, which a developer has to catch.
    evidence: field
    source: bockeler-2025
  - problem: review-queues
    how: One person and one assistant produce changes, and another person's review still has to be scheduled.
    evidence: reading
x-pb-fit:
  - when: { who-writes-code: people-with-ai-assistants }
    effect: fits
    why: GitHub's guidance assumes a developer who stays in charge and checks what the assistant writes.
    evidence: origin
    source: copilot-best
  - when: { who-writes-code: mostly-agents }
    effect: strains
    why: One change at a time with a person reading it does not describe a setup where agents run long tasks unattended.
    evidence: reading
  - when: { work-type: new-product }
    effect: fits
    why: A small, self-contained JavaScript task was finished 55.8% faster with Copilot in a controlled experiment, and early work on a product may resemble it.
    evidence: reading
    source: peng-2023
  - when: { work-type: ongoing-product }
    effect: strains
    why: In a 2025 trial, experienced open-source developers took 19% longer on tasks in large, mature repositories they knew well when AI tools were allowed.
    evidence: field
    source: metr-2025
  - when: { cost-of-late-change: high }
    effect: strains
    why: In a study of mainly university students, those with an assistant wrote less secure code in four of five tasks and were more likely to believe it was secure, which matters where a flaw is costly to fix.
    evidence: reading
    source: perry-2023
x-pb-ai-era:
  status: new
  summary: By March 2025, agentic modes in coding assistants could run tests and try to fix the errors themselves, and Böckeler still steered them all the time.
  source: bockeler-2025
x-pb-sources:
  - key: github-2021
    title: "Introducing GitHub Copilot: your AI pair programmer"
    author: Nat Friedman
    year: 2021
    url: https://github.blog/news-insights/product-news/introducing-github-copilot-ai-pair-programmer/
    kind: primary
    accessed: 2026-12-27
  - key: copilot-best
    title: Best practices for using GitHub Copilot
    author: GitHub
    year: n.d.
    url: https://docs.github.com/en/copilot/get-started/best-practices
    kind: primary
    accessed: 2026-12-27
  - key: aider-home
    title: "Aider: AI pair programming in your terminal"
    author: Aider
    year: n.d.
    url: https://aider.chat/
    kind: primary
    accessed: 2026-12-27
  - key: aider-modes
    title: Chat modes
    author: Aider
    year: n.d.
    url: https://aider.chat/docs/usage/modes.html
    kind: primary
    accessed: 2026-12-27
  - key: aider-tips
    title: Tips
    author: Aider
    year: n.d.
    url: https://aider.chat/docs/usage/tips.html
    kind: primary
    accessed: 2026-12-27
  - key: aider-git
    title: Git integration
    author: Aider
    year: n.d.
    url: https://aider.chat/docs/git.html
    kind: primary
    accessed: 2026-12-27
  - key: on-pairing
    title: On Pair Programming
    author: [Birgitta Böckeler, Nina Siessegger]
    year: 2020
    url: https://martinfowler.com/articles/on-pair-programming.html
    kind: commentary
    accessed: 2026-12-27
  - key: bockeler-inline
    title: In-line assistance - how can it get in the way?
    author: Birgitta Böckeler
    year: 2023
    url: https://martinfowler.com/articles/exploring-gen-ai/04-coding-assistance-how-in-the-way.html
    kind: field
    accessed: 2026-12-27
  - key: bockeler-2023
    title: Coding assistants do not replace pair programming
    author: Birgitta Böckeler
    year: 2023
    url: https://martinfowler.com/articles/exploring-gen-ai/05-not-your-pair-programmer.html
    kind: commentary
    accessed: 2026-12-27
  - key: sobocinski-2023
    title: TDD with GitHub Copilot
    author: Paul Sobocinski
    year: 2023
    url: https://martinfowler.com/articles/exploring-gen-ai/06-tdd-with-coding-assistance.html
    kind: field
    accessed: 2026-12-27
  - key: bockeler-2025
    title: The role of developer skills in agentic coding
    author: Birgitta Böckeler
    year: 2025
    url: https://martinfowler.com/articles/exploring-gen-ai/13-role-of-developer-skills.html
    kind: field
    accessed: 2026-12-27
  - key: peng-2023
    title: "The Impact of AI on Developer Productivity: Evidence from GitHub Copilot"
    author: [Sida Peng, Eirini Kalliamvakou, Peter Cihon, Mert Demirer]
    year: 2023
    url: https://arxiv.org/abs/2302.06590
    kind: field
    accessed: 2026-12-27
  - key: perry-2023
    title: Do Users Write More Insecure Code with AI Assistants?
    author: [Neil Perry, Megha Srivastava, Deepak Kumar, Dan Boneh]
    year: 2023
    url: https://arxiv.org/abs/2211.03622
    kind: field
    accessed: 2026-12-27
  - key: ma-2023
    title: Is AI the better programming partner? Human-Human Pair Programming vs. Human-AI pAIr Programming
    author: [Qianou Ma, Tongshuang Wu, Kenneth Koedinger]
    year: 2023
    url: https://arxiv.org/abs/2306.05153
    kind: field
    accessed: 2026-12-27
  - key: welter-2025
    title: "From Developer Pairs to AI Copilots: A Comparative Study on Knowledge Transfer"
    author: [Alisa Welter, Niklas Schneider, Tobias Dick, Kallistos Weis, Christof Tinnes, Marvin Wyrich, Sven Apel]
    year: 2025
    url: https://arxiv.org/abs/2506.04785
    kind: field
    accessed: 2026-12-27
  - key: metr-2025
    title: Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity
    author: [Joel Becker, Nate Rush, Beth Barnes, David Rein]
    year: 2025
    url: https://arxiv.org/abs/2507.09089
    kind: field
    accessed: 2026-12-27
x-pb-kit: ai-pair-programming
x-pb-reviewed: 2026-12-27
---
AI pair programming is a developer and an AI coding assistant working on the same code in turns: the developer says what is wanted, the assistant proposes code or edits, and the developer checks them. GitHub presented Copilot in 2021 as "a new AI pair programmer".[^github-2021] **Our reading:** the term has no agreed definition, and tool makers and users apply it to different amounts of help.

## At a glance

![A developer and an assistant pass four small rounds back and forth, each change checked at a bar and kept or thrown away, compared with one large request checked only at the end](ai-pair-programming.svg)

The upper lanes show one session cut into small rounds. The first round is talk that changes no files. In each later round the assistant's change comes back to the developer, who checks it and either commits it or throws it away. The lower lane shows the same developer making one large request: the unread changes pile up and the check comes late. The figure is schematic; none of its lengths is measured.

## Words used here

| Word | What it means here |
|---|---|
| Suggestion | Code that the assistant proposes and the developer may accept or reject.[^copilot-best] |
| Ask mode | In Aider, a mode that discusses the code without changing it.[^aider-modes] |
| Agentic modes | Settings in which the assistant changes files, runs tests and tries to fix the errors that follow.[^bockeler-2025] |
| Vertical slice | **Our reading:** one thin piece that works from end to end, built before the rest. |
| Pre-commit hooks | **Our reading:** checks that Git runs automatically before it records a commit. |

## Where it comes from

Pair programming is two people writing code together on one machine. Its classic roles are a driver at the keyboard and a navigator who reviews and thinks further ahead.[^on-pairing] GitHub borrowed the name when it launched a technical preview of Copilot on June 29, 2021. That tool used the surrounding code to suggest lines or whole functions.[^github-2021] **Our reading:** the label may be older than this announcement.

Other tools use the phrase too. Aider, a command-line tool, calls itself "AI pair programming in your terminal" and can edit the files of an existing codebase.[^aider-home]

## What it solves

- **Writing the routine parts.** GitHub lists tests, repetitive code, syntax errors and explaining code among the things Copilot does best.[^copilot-best]
- **Finishing a small task sooner.** In a controlled experiment that ended in June 2022, developers recruited through a freelancing platform wrote an HTTP server in JavaScript. Those with Copilot finished 55.8% faster. The authors work for Microsoft, GitHub and MIT.[^peng-2023]
- **Getting unstuck and looking things up.** Birgitta Böckeler of Thoughtworks writes that assistants can help with both, and can speed up writing code in some circumstances.[^bockeler-2023]
- **Agreeing before editing.** Aider has an ask mode that discusses code without changing it, and recommends going back and forth between that and the mode that edits.[^aider-modes]

## What it does not solve

- **Spreading knowledge through the team.** Böckeler argues that pairing between people builds collective ownership of code. It also shares unwritten knowledge, which a language model has no access to.[^bockeler-2023]
- **Keeping the design in shape.** A Thoughtworks team found Copilot's ability limited in the refactoring step of test-driven development, especially for changes beyond a single method or function.[^sobocinski-2023]
- **Replacing the developer's judgment.** GitHub says Copilot is not designed to replace your expertise, and that you remain in charge.[^copilot-best]
- **Our reading:** it does not give a second person's review. A change that one developer and one assistant produced has been read by one person.

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| A developer directs the work and reads what comes back | fits | GitHub's advice assumes this: understand a suggestion before you use it.[^copilot-best] |
| A small, self-contained programming task | fits | The 2022 experiment measured a large speed gain on such a task.[^peng-2023] |
| Experienced developers in a large codebase they know well | strains | 16 open-source developers took 19% longer on 246 tasks when AI tools were allowed, in early 2025.[^metr-2025] |
| Security matters | strains | Participants with an assistant wrote less secure code in four of five tasks.[^perry-2023] |
| Agents run long tasks with nobody watching | strains | **Our reading:** the turns that define pairing are gone, and the team needs other checks. |

The authors of the 2025 trial say many of the factors behind the slowdown are specific to their setting. They say their results do not imply that current tools are unhelpful in many realistic settings.[^metr-2025] The security study used OpenAI's codex-davinci-002 model, and its 47 participants were mainly university students.[^perry-2023]

## Strengths and weaknesses

- **Our reading:** it is available when a colleague is not. One developer can start a session at any time, without booking anyone.
- **Strength:** it can remind. In a small study with students, Copilot sometimes pointed out details that were easy to miss, such as a missing database commit.[^welter-2025]
- **Weakness:** suggestions get less scrutiny than a partner's. In the same study, the students tended to accept Copilot's suggestions with less scrutiny than those from a human partner.[^welter-2025]
- **Weakness:** the feeling of speed can mislead. In the 2025 trial, the developers estimated afterwards that AI had cut their time by 20%, when tasks had taken 19% longer.[^metr-2025]
- **Unsettled:** a 2023 review found mixed results for both human and AI pairing, and too little research to conclude how effective AI pairing is.[^ma-2023]

## How it goes wrong

- **Review fatigue.** Reviewing a stream of small suggestions can lead to fatigue. Böckeler warns that developers who do not deal with it might get sloppy and complacent.[^bockeler-inline]
- **Bad examples spread.** Böckeler wrote in 2023 that the tools could not tell good code from bad in the files they read. They could copy poor patterns, or stay with old ones after a refactoring.[^bockeler-inline]
- **The assistant goes broad.** Böckeler describes a migration where a tool tried converting all UI components at once, instead of starting with one component and a vertical slice.[^bockeler-2025]
- **Symptoms get patched.** In her example, a tool met a memory error in a build by raising the memory limit instead of asking why so much was used.[^bockeler-2025]
- **Hooks are skipped.** By default Aider commits its edits without running pre-commit hooks. An option turns them on.[^aider-git]

## How to adopt it

**Our reading:** start with one developer, one repository under version control and tests that already run.

1. Say what you want first, and discuss the approach before any file changes.[^aider-modes]
2. Give the assistant only the files that matter, and break the goal into small steps.[^aider-tips]
3. Understand each change before you keep it, and let tests and linters check it too.[^copilot-best]
4. Keep each change easy to undo. Aider commits every edit and has a command that discards the last one.[^aider-git]
5. When it gets stuck, start a fresh conversation, or write the next step yourself and hand back.[^aider-tips]
6. Try test-first: write a descriptive test, check that it fails correctly, then let the assistant help write the code that passes it.[^sobocinski-2023]
7. **Our reading:** keep human review, and keep pairing with people where knowledge has to spread.

## How it relates

The name comes from [Pair Programming](pair-programming.md), where both partners are people. Böckeler's advice is to use assistants to make pairs better, and not to replace pairing.[^bockeler-2023] A Thoughtworks team describes working with Copilot in [Test-Driven Development](test-driven-development.md), where a failing test gives fast feedback on what the assistant wrote.[^sobocinski-2023] Vibe coding is easy to confuse with it, since both involve asking a model for code. **Our reading:** the difference is whether someone reads and checks the change.

## What changes with AI

**Our reading:** an assistant can now do more between two checks than the 2021 preview did.

- In 2021 the preview suggested lines and functions as the developer typed.[^github-2021]
- By March 2025, Böckeler described agentic modes that change existing codebases, run tests and try to fix the errors that follow. She still intervened, corrected and steered all the time.[^bockeler-2025]
- **Our reading:** the more the assistant does between two checks, the closer a session moves to the lower lane of the figure. Choosing how big a step to allow is now part of the practice.

## Sources

<!-- Generated by tools/build-index. Do not edit by hand. -->

[^github-2021]: Nat Friedman (2021). [Introducing GitHub Copilot: your AI pair programmer](https://github.blog/news-insights/product-news/introducing-github-copilot-ai-pair-programmer/). Primary source, accessed 2026-12-27.

[^copilot-best]: GitHub (n.d.). [Best practices for using GitHub Copilot](https://docs.github.com/en/copilot/get-started/best-practices). Primary source, accessed 2026-12-27.

[^aider-home]: Aider (n.d.). [Aider: AI pair programming in your terminal](https://aider.chat/). Primary source, accessed 2026-12-27.

[^aider-modes]: Aider (n.d.). [Chat modes](https://aider.chat/docs/usage/modes.html). Primary source, accessed 2026-12-27.

[^aider-tips]: Aider (n.d.). [Tips](https://aider.chat/docs/usage/tips.html). Primary source, accessed 2026-12-27.

[^aider-git]: Aider (n.d.). [Git integration](https://aider.chat/docs/git.html). Primary source, accessed 2026-12-27.

[^on-pairing]: Birgitta Böckeler, Nina Siessegger (2020). [On Pair Programming](https://martinfowler.com/articles/on-pair-programming.html). Commentary, accessed 2026-12-27.

[^bockeler-inline]: Birgitta Böckeler (2023). [In-line assistance - how can it get in the way?](https://martinfowler.com/articles/exploring-gen-ai/04-coding-assistance-how-in-the-way.html). Field study or report, accessed 2026-12-27.

[^bockeler-2023]: Birgitta Böckeler (2023). [Coding assistants do not replace pair programming](https://martinfowler.com/articles/exploring-gen-ai/05-not-your-pair-programmer.html). Commentary, accessed 2026-12-27.

[^sobocinski-2023]: Paul Sobocinski (2023). [TDD with GitHub Copilot](https://martinfowler.com/articles/exploring-gen-ai/06-tdd-with-coding-assistance.html). Field study or report, accessed 2026-12-27.

[^bockeler-2025]: Birgitta Böckeler (2025). [The role of developer skills in agentic coding](https://martinfowler.com/articles/exploring-gen-ai/13-role-of-developer-skills.html). Field study or report, accessed 2026-12-27.

[^peng-2023]: Sida Peng, Eirini Kalliamvakou, Peter Cihon, Mert Demirer (2023). [The Impact of AI on Developer Productivity: Evidence from GitHub Copilot](https://arxiv.org/abs/2302.06590). Field study or report, accessed 2026-12-27.

[^perry-2023]: Neil Perry, Megha Srivastava, Deepak Kumar, Dan Boneh (2023). [Do Users Write More Insecure Code with AI Assistants?](https://arxiv.org/abs/2211.03622). Field study or report, accessed 2026-12-27.

[^ma-2023]: Qianou Ma, Tongshuang Wu, Kenneth Koedinger (2023). [Is AI the better programming partner? Human-Human Pair Programming vs. Human-AI pAIr Programming](https://arxiv.org/abs/2306.05153). Field study or report, accessed 2026-12-27.

[^welter-2025]: Alisa Welter, Niklas Schneider, Tobias Dick, Kallistos Weis, Christof Tinnes, Marvin Wyrich, Sven Apel (2025). [From Developer Pairs to AI Copilots: A Comparative Study on Knowledge Transfer](https://arxiv.org/abs/2506.04785). Field study or report, accessed 2026-12-27.

[^metr-2025]: Joel Becker, Nate Rush, Beth Barnes, David Rein (2025). [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089). Field study or report, accessed 2026-12-27.
