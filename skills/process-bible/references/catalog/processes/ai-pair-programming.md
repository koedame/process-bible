# AI pair programming

`ai-pair-programming` · practice · Working with AI agents · also called pAIr programming

A developer and an AI coding assistant work on the same code in turns, with the developer steering and checking what the assistant proposes.

* This page as Markdown: https://process-bible.koeda.me/processes/ai-pair-programming.md
* Origin: GitHub, 2021
* Starter kit: [Start AI pair programming](../kits/ai-pair-programming.md)
* With AI (new): By March 2025, agentic modes in coding assistants could run tests and try to fix the errors themselves, and Böckeler still steered them all the time.[^bockeler-2025]

## Words used here

| Word | What it means here |
|---|---|
| Suggestion | Code that the assistant proposes and the developer may accept or reject.[^copilot-best] |
| Ask mode | In Aider, a mode that discusses the code without changing it.[^aider-modes] |
| Agentic modes | Settings in which the assistant changes files, runs tests and tries to fix the errors that follow.[^bockeler-2025] |
| Vertical slice | **Our reading:** one thin piece that works from end to end, built before the rest. |
| Pre-commit hooks | **Our reading:** checks that Git runs automatically before it records a commit. |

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

## How to adopt it

**Our reading:** start with one developer, one repository under version control and tests that already run.

1. Say what you want first, and discuss the approach before any file changes.[^aider-modes]
2. Give the assistant only the files that matter, and break the goal into small steps.[^aider-tips]
3. Understand each change before you keep it, and let tests and linters check it too.[^copilot-best]
4. Keep each change easy to undo. Aider commits every edit and has a command that discards the last one.[^aider-git]
5. When it gets stuck, start a fresh conversation, or write the next step yourself and hand back.[^aider-tips]
6. Try test-first: write a descriptive test, check that it fails correctly, then let the assistant help write the code that passes it.[^sobocinski-2023]
7. **Our reading:** keep human review, and keep pairing with people where knowledge has to spread.

## How it goes wrong

- **Review fatigue.** Reviewing a stream of small suggestions can lead to fatigue. Böckeler warns that developers who do not deal with it might get sloppy and complacent.[^bockeler-inline]
- **Bad examples spread.** Böckeler wrote in 2023 that the tools could not tell good code from bad in the files they read. They could copy poor patterns, or stay with old ones after a refactoring.[^bockeler-inline]
- **The assistant goes broad.** Böckeler describes a migration where a tool tried converting all UI components at once, instead of starting with one component and a vertical slice.[^bockeler-2025]
- **Symptoms get patched.** In her example, a tool met a memory error in a build by raising the memory limit instead of asking why so much was used.[^bockeler-2025]
- **Hooks are skipped.** By default Aider commits its edits without running pre-commit hooks. An option turns them on.[^aider-git]

## Problems it addresses

* `agent-misses-intent`: Aider recommends agreeing on an approach in a mode that cannot edit files before telling the assistant to go ahead. (a study or report)[^aider-modes]
* `ai-code-unchecked`: GitHub's guidance asks the developer to understand, review and test a suggestion before using it. (the proposer's own material)[^copilot-best]

## Problems it is named as not solving

* `knowledge-silos`: An assistant cannot pass on team knowledge that nobody wrote down, or build shared ownership among people. (a study or report)[^bockeler-2023]
* `code-health-declines`: A practitioner reports duplicate and overly complex code from agentic assistants, which a developer has to catch. (a study or report)[^bockeler-2025]
* `review-queues`: **Our reading:** One person and one assistant produce changes, and another person's review still has to be scheduled.

## The rows the chooser weighs

* Fits `who-writes-code=people-with-ai-assistants`: GitHub's guidance assumes a developer who stays in charge and checks what the assistant writes. (the proposer's own material)[^copilot-best]
* Strains `who-writes-code=mostly-agents`: **Our reading:** One change at a time with a person reading it does not describe a setup where agents run long tasks unattended.
* Fits `work-type=new-product`: **Our reading:** A small, self-contained JavaScript task was finished 55.8% faster with Copilot in a controlled experiment, and early work on a product may resemble it.[^peng-2023]
* Strains `work-type=ongoing-product`: In a 2025 trial, experienced open-source developers took 19% longer on tasks in large, mature repositories they knew well when AI tools were allowed. (a study or report)[^metr-2025]
* Strains `cost-of-late-change=high`: **Our reading:** In a study of mainly university students, those with an assistant wrote less secure code in four of five tasks and were more likely to believe it was secure, which matters where a flaw is costly to fix.[^perry-2023]

## Relations

* this derived-from [Pair Programming](pair-programming.md): It borrows the name and the idea of a second mind at the keyboard, and a 2023 memo argues that it delivers only part of what two people pairing get.
* this used-with [Test-Driven Development](test-driven-development.md): A Thoughtworks team reports using Copilot inside the test, code and refactor cycle, with the tests checking what it wrote.
* this confused-with [Vibe coding](vibe-coding.md): Pairing as described here keeps a developer reading and checking each change.
* [Pair Programming](pair-programming.md) confused-with this: Böckeler argues that a coding assistant meets few of the goals of pairing two people.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^copilot-best]: GitHub (n.d.). [Best practices for using GitHub Copilot](https://docs.github.com/en/copilot/get-started/best-practices). Primary source, accessed 2026-12-27.

[^aider-modes]: Aider (n.d.). [Chat modes](https://aider.chat/docs/usage/modes.html). Primary source, accessed 2026-12-27.

[^aider-tips]: Aider (n.d.). [Tips](https://aider.chat/docs/usage/tips.html). Primary source, accessed 2026-12-27.

[^aider-git]: Aider (n.d.). [Git integration](https://aider.chat/docs/git.html). Primary source, accessed 2026-12-27.

[^bockeler-inline]: Birgitta Böckeler (2023). [In-line assistance - how can it get in the way?](https://martinfowler.com/articles/exploring-gen-ai/04-coding-assistance-how-in-the-way.html). Field study or report, accessed 2026-12-27.

[^bockeler-2023]: Birgitta Böckeler (2023). [Coding assistants do not replace pair programming](https://martinfowler.com/articles/exploring-gen-ai/05-not-your-pair-programmer.html). Commentary, accessed 2026-12-27.

[^sobocinski-2023]: Paul Sobocinski (2023). [TDD with GitHub Copilot](https://martinfowler.com/articles/exploring-gen-ai/06-tdd-with-coding-assistance.html). Field study or report, accessed 2026-12-27.

[^bockeler-2025]: Birgitta Böckeler (2025). [The role of developer skills in agentic coding](https://martinfowler.com/articles/exploring-gen-ai/13-role-of-developer-skills.html). Field study or report, accessed 2026-12-27.

[^peng-2023]: Sida Peng, Eirini Kalliamvakou, Peter Cihon, Mert Demirer (2023). [The Impact of AI on Developer Productivity: Evidence from GitHub Copilot](https://arxiv.org/abs/2302.06590). Field study or report, accessed 2026-12-27.

[^perry-2023]: Neil Perry, Megha Srivastava, Deepak Kumar, Dan Boneh (2023). [Do Users Write More Insecure Code with AI Assistants?](https://arxiv.org/abs/2211.03622). Field study or report, accessed 2026-12-27.

[^ma-2023]: Qianou Ma, Tongshuang Wu, Kenneth Koedinger (2023). [Is AI the better programming partner? Human-Human Pair Programming vs. Human-AI pAIr Programming](https://arxiv.org/abs/2306.05153). Field study or report, accessed 2026-12-27.

[^welter-2025]: Alisa Welter, Niklas Schneider, Tobias Dick, Kallistos Weis, Christof Tinnes, Marvin Wyrich, Sven Apel (2025). [From Developer Pairs to AI Copilots: A Comparative Study on Knowledge Transfer](https://arxiv.org/abs/2506.04785). Field study or report, accessed 2026-12-27.

[^metr-2025]: Joel Becker, Nate Rush, Beth Barnes, David Rein (2025). [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
