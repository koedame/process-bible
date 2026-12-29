# ChatOps

`chatops` · practice · Delivery and operations

Running operational tasks as chat commands to a bot, where the team can see each command and its result.

* This page as Markdown: https://process-bible.koeda.me/processes/chatops.md
* Origin: GitHub engineers (Hubot, the earliest example we read; the name has no known originator), 2011
* Starter kit: [Start ChatOps](../kits/chatops.md)
* With AI (no-change-reported): No source we read for this page reports how AI has changed the practice.

## Words used here

| Word | What it means here |
|---|---|
| Bot | **Our reading:** a program in the chat that takes a typed message, runs it against other systems and posts what came back. |
| Command | **Our reading:** a message typed to the bot that starts a prepared task. GitHub compares running one with using a terminal.[^gh-oncall] |
| Side effect | **Our reading:** a change that a command makes to a system, beyond showing information. Hubot asks for confirmation when a command declares one.[^hubot-readme] |
| On-call | **Our reading:** holding the duty to respond when a running service breaks, usually for a set shift. |

## What it solves

- It lets teammates see each command and, when it is invoked from Slack, its results. GitHub finds this especially useful during incidents.[^gh-oncall]
- It turns repeated investigation steps into commands, so on-call engineers diagnose faster.[^gh-oncall]
- It can give a result without giving the person more access. In GitHub's example, the bot ran log queries and the engineer needed no extra database access.[^gh-oncall]
- It helps find documentation: GitHub has a command that searches only the repositories relevant to one team.[^gh-oncall]

## What it does not solve

- **Our reading:** It does not decide who may run what. A bot that can deploy or repair needs its own permission rules.
- People still need to judge the results. GitHub describes the output as a head start that the engineer takes further.[^gh-oncall]
- Noise can build up. A study of development bots in general reports that they can overload Slack channels, or post so often that developers stop paying attention.[^erlenhov-2020]

## When it fits, when it strains

| Situation | Effect | Why |
|---|---|---|
| On-call and incident work | Fits | GitHub says it is especially useful where the aim is to mitigate and find the cause quickly.[^gh-oncall] |
| Tasks repeated in the same way | Fits | Common problems come with common investigation and remediation steps.[^gh-oncall] |
| Engineers away from their desks | Fits | One interviewee said a bot can get data from behind the company firewall while they are out of the office.[^erlenhov-2020] |
| Busy channels with many bots | Strains | The study reports bots overloading Slack channels with information.[^erlenhov-2020] |
| Tasks with no agreed steps | Strains | **Our reading:** A command needs a procedure that someone has already worked out. |

## Strengths and weaknesses

### Strengths

- Experts' debugging practice becomes a reusable command, and users can feed improvements back into it.[^gh-oncall]
- A study of development bots says a chat bot can collect information from different systems in one place, often a team chat, where people can act on it.[^erlenhov-2020]

In that study's survey of people who had used such bots, 36% agreed that ChatOps was a reason to use them, against 85% for problem notifications.[^erlenhov-2020]

### Weaknesses

- **Our reading:** Someone has to write and maintain the commands, and a command that drifts from the system misleads with confidence.
- Frequent posts interrupt people, and the study lists interruption and noise among the challenges of development bots.[^erlenhov-2020]

## How to adopt it

1. Pick a task that the team repeats, such as a common log query.[^gh-oncall] **Our reading:** Begin with one that only reads.
2. Run it from the shared chat, so that others see the request and the result.[^gh-oncall]
3. Declare which commands have side effects and require confirmation for them.[^hubot-readme]
4. Send each notification only to the people who need it.[^erlenhov-2020]
5. Turn the well-defined tasks you repeat during incidents into commands.[^gh-oncall]

## How it goes wrong

- **Everything to one channel.** An interviewee said everyone got all the notifications, and that probably most of them wanted only a few.[^erlenhov-2020]
- **Our reading:** Commands nobody can find. A newcomer may not know a command exists. GitHub's example shows the search working: a new engineer lists the commands and finds one.[^gh-oncall]
- **Our reading:** Side effects by accident. A mistyped command can change production. Hubot's command system asks for confirmation when a command declares side effects.[^hubot-readme]

## Problems it addresses

* `manual-chores-crowd-out-work`: GitHub turns tasks that are repeated during incidents, such as common log queries, into commands. (the proposer's own material)[^gh-oncall]
* `knowledge-silos`: GitHub's subject matter experts write their debugging practices into commands that any on-call engineer can run. (the proposer's own material)[^gh-oncall]
* `incidents-chaotic`: Teammates can see which commands were run and what came back, when the commands are invoked from Slack. (the proposer's own material)[^gh-oncall]

## Problems it is named as not solving

* `authority-unclear`: **Our reading:** A command that anyone in a room can type still needs a decision about who may run it.

## The rows the chooser weighs

* Fits `work-type=maintenance-operations`: GitHub's examples are support requests, incident diagnosis and operational actions on running services. (the proposer's own material)[^gh-oncall]
* Fits `audit=traceability-required`: **Our reading:** Commands typed in a channel leave a visible history, though a chat log alone may not meet an auditor's rules.

## Relations

* this used-with [On-call rotation](on-call-rotation.md): GitHub describes on-call engineers running codified incident tasks as ChatOps commands.

## Comparisons, combinations and tools

The catalog has none that names it.

## Sources

[^gh-oncall]: Yaswanth Anantharaju (2021). [Using ChatOps to help Actions on-call engineers](https://github.blog/engineering/infrastructure/using-chatops-to-help-actions-on-call-engineers/). Primary source, accessed 2026-12-27.

[^hubot-readme]: hubotio (n.d.). [Hubot (README)](https://github.com/hubotio/hubot/blob/main/README.md). Primary source, accessed 2026-12-27.

[^erlenhov-2020]: Linda Erlenhov, Francisco Gomes de Oliveira Neto, Philipp Leitner (2020). [An Empirical Study of Bots in Software Development: Characteristics and Challenges from a Practitioner's Perspective](https://arxiv.org/abs/2005.13969). Field study or report, accessed 2026-12-27.

From [Process Bible](https://process-bible.koeda.me) by koedame. The text and figures on the site are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
