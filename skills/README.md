# Agent skill

`process-bible/` is the skill people install from this repository, as a Claude Code plugin (`.claude-plugin/`) or with
the skills CLI, and the site serves as `/skill/process-bible.zip`. With it an agent can find a page, read a
process, compare processes, suggest candidates for a situation, set one up and review the current way of working.

| Path | What it is | Written by |
|---|---|---|
| `process-bible/SKILL.md` | When to use the skill, the rules for every answer and the three procedures | hand |
| `process-bible/LICENSE`, `process-bible/NOTICE.md` | The license of the skill files and where the catalog comes from | hand |

`tools/build-skill` writes the rest, the catalog, from `bundle/`. It is committed because installing the skill copies
this directory, and `tools/check-skill` fails when it is out of date. Do not edit it by hand:

| Path | What it is |
|---|---|
| `references/catalog/processes.md` | One line per process |
| `references/catalog/problems.md` | Each problem with the processes that address it and those that do not |
| `references/catalog/situations.md` | For each value of each situation axis, the processes that fit or strain |
| `references/catalog/processes/<id>.md` | One card per process: what it solves and does not solve, claims with sources, where it fits and strains, strengths and weaknesses, how to adopt it, how it goes wrong, relations, the pages that set it beside others |
| `references/catalog/left-out.md` | The candidates that have no page, with the reason, from the inclusion guide |
| `references/catalog/together.md` | The comparison, combination and tool pages, with the processes each one covers |
| `references/catalog/compare/<id>.md`, `combine/<id>.md`, `tools/<id>.md` | Those pages, with their sources. Figures appear as their description |
| `references/catalog/kits/<id>.md` | One starter kit, from `bundle/en/start/`, with its Markdown templates as code blocks at the end |
| `references/catalog/kits/<id>/` | The other templates of that kit (scripts, CI files, CSV and so on), as files |

Apart from those two lists, the site's guides are not in the skill. A card does not carry where a process comes from, how it relates in prose or
the full account of what changes with AI; the skill gives the address of the page that does.

`tools/check-skill` makes the skill and fails when a link inside it is broken, a process, comparison, combination or
tool page gets no file, the license
differs from the one at the root of the repository or the skill is over 5 MB unpacked or over 512 files. The
[skills extension](https://github.com/modelcontextprotocol/ext-skills) of MCP sets 512 files as the most every
client accepts for one skill.

The plugin's source is the root of the repository, so whatever Claude Code loads from a plugin's root would be
installed with the skill. `tools/check-skill` also fails when the root holds such a file or directory (`hooks/`,
`commands/`, `agents/`, `bin/`, `.mcp.json`, `settings.json` and the like), when `skills/` holds a second directory
and when a manifest in `.claude-plugin/` declares anything beyond a description of the plugin.
