---
type: Guide
title: Use the catalog with an agent
description: Install the skill, or point an agent at the Markdown version of any page and the file that lists them all.
x-pb-id: use-with-agents
---
An agent can read this catalog without a browser.

## Install the skill

The `process-bible` skill lets the agent on your machine look up and compare processes, suggest some for your
situation, set one up in your repository and review the way you work now.

Download [process-bible.zip](https://process-bible.koeda.me/skill/process-bible.zip). It holds one folder,
`process-bible`.

- **Claude Code, for all your projects:** unpack it into `~/.claude/skills/`.
- **Claude Code, for one project:** unpack it into `.claude/skills/` at the root of the project.
- **Claude.ai:** upload the zip file as a skill in the settings.
- **Other agents:** unpack it anywhere, then tell the agent to read `process-bible/SKILL.md` and follow it.

```bash
mkdir -p ~/.claude/skills
unzip process-bible.zip -d ~/.claude/skills/
```

Then describe your situation in your own words:

```text
We are five people, and every release brings new bugs. What should we change?
```

The skill carries the lists of processes, problems and situations, one card per process, the comparison, combination
and tool pages and the starter kits, so it also works without network access. To get newer pages, delete the folder and unpack a new download. The skill files are released under
the MIT License.

## Without the skill

- [llms.txt](https://process-bible.koeda.me/llms.txt) lists every page with a one-line description.
- Each process page is also at the same address with `.md` at the end, for example `https://process-bible.koeda.me/processes/scrum.md`.

A process page in Markdown starts with structured data: the problems it solves and does not solve, its relations, the situations where it fits or strains, and its sources.

## Connect over MCP

A [Model Context Protocol](https://modelcontextprotocol.io/) server is at `https://process-bible.koeda.me/mcp`. It uses Streamable HTTP, needs no account and only reads. In Claude Code:

```bash
claude mcp add --transport http process-bible https://process-bible.koeda.me/mcp
```

Other clients take the same address as a remote server.

The server also serves the `process-bible` skill, through the
[skills extension](https://modelcontextprotocol.io/extensions/skills/overview) of MCP, so a client that supports the
extension can load it without the zip file. Claude Code does so only in some versions, plans and kinds of session:
see [its conditions](https://code.claude.com/docs/en/mcp#use-skills-from-mcp-servers). Where they are not met, install
the skill from the zip file.

| Tool | What it returns |
|---|---|
| `recommend` | Processes for a situation, problems or both, with reasons and sources. It runs the same function as the [chooser](https://process-bible.koeda.me/choose/). |
| `search` | Pages that match words, best first. |
| `list_processes` | Processes filtered by kind, layer and status in the AI era. |
| `get_process` | One process page as Markdown. |
| `get_problem` | One problem with what helps and what does not, or the list of problems. |
| `compare` | Two to four processes side by side on the same fields. |
| `get_relations` | How a process relates to others, and the pages it appears on. |
| `get_starter_kit` | The starter kit where there is one, otherwise how to adopt the process. |

Every answer names this site, the version of the content and the license, and gives addresses to cite.

The server limits how often one address can ask and how large a request or an answer may be. Over the request limit, it answers with status 429 and the number of seconds to wait.

## A request to try

```text
Read https://process-bible.koeda.me/llms.txt. Our releases are slow and risky.
Name the ways of working that address this, what each one leaves unsolved,
and the sources.
```
