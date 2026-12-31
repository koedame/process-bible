<div align="center">

# Process Bible

**A catalog of ways of working in software, product and design: what each one solves, what it does not, and how to start.**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/hero-dark.png">
  <img alt="The Scrum page of the website, showing the figure of one Sprint: what is planned, when it is judged and what goes into the next plan" src="docs/images/hero-light.png">
</picture>

[![CI](https://github.com/koedame/process-bible/actions/workflows/ci.yml/badge.svg)](https://github.com/koedame/process-bible/actions/workflows/ci.yml)
![Code: MIT](https://img.shields.io/badge/code-MIT-0f7b6c)
![Content: CC BY 4.0](https://img.shields.io/badge/content-CC%20BY%204.0-0f7b6c)

### [process-bible.koeda.me](https://process-bible.koeda.me)

[For AI agents](#for-ai-agents) · [Report an error](#contributing) · [Run the checks](#run-the-checks) · [License](#license)

</div>

For every process the catalog records what it is and where it comes from, what it solves and what it does not, when it fits, how it relates to other processes and how to adopt it. Each claim cites a public source or says that it is our reading.

## Highlights

- **More than 190 ways of working.** Each has its own page, from Scrum and Kanban to ways of working with AI agents.
- **What it does not solve, too.** Every process page says where it strains, not only where it helps.
- **Sources you can open.** Claims cite a public source, and our own judgment is marked "Our reading".
- **Start from the problem.** [Say what is going wrong](https://process-bible.koeda.me/choose/) and see which processes speak to it.

## For AI agents

**Install the skill.** It carries the whole catalog, so it also works without network access. In Claude Code:

```bash
claude plugin marketplace add koedame/process-bible
claude plugin install koedame@process-bible
```

In Codex, Cursor, GitHub Copilot, Gemini CLI and other agents the [skills CLI](https://github.com/vercel-labs/skills) knows:

```bash
npx skills add koedame/process-bible
```

Claude Desktop and claude.ai take [the zip file](https://process-bible.koeda.me/skill/process-bible.zip) as an uploaded skill.

To copy the skill by hand, put `skills/process-bible/` where your agent reads skills: `~/.agents/skills/` for Codex, Gemini CLI, GitHub Copilot and Cursor, or `~/.claude/skills/` for Claude Code:

```bash
git clone --depth 1 https://github.com/koedame/process-bible.git
mkdir -p ~/.agents/skills ~/.claude/skills
cp -R process-bible/skills/process-bible ~/.agents/skills/
cp -R process-bible/skills/process-bible ~/.claude/skills/
```

**Or connect over MCP.** The server needs no account and only reads. In Claude Code:

```bash
claude mcp add --transport http process-bible https://process-bible.koeda.me/mcp
```

Other clients take the same address as a remote server. Its tools:

| Tool | What it does |
|---|---|
| `search` | Finds pages by words or a name |
| `list_processes` | Lists processes by kind, layer and status in the AI era |
| `get_process` | Reads the page of one process |
| `get_problem` | Reads the page of one problem, or lists all problems |
| `compare` | Puts two to four processes side by side |
| `recommend` | Lists processes for a situation, problems or both |
| `get_starter_kit` | Returns the starter kit of a process |
| `get_relations` | Lists how a process relates to others |

Without either, an agent can start from [llms.txt](https://process-bible.koeda.me/llms.txt), which lists every page as Markdown. [Use the catalog with an agent](https://process-bible.koeda.me/for-agents/) says more.

## Layout

| Path | What is in it |
|---|---|
| [`bundle/en/`](bundle/en/index.md) | The catalog, as an [OKF](https://github.com/GoogleCloudPlatform/knowledge-catalog/blob/main/okf/SPEC.md) v0.3 bundle: one Markdown file per page, figures beside it |
| `tools/` | The checks, the index and figure builders, the figure sources and the list of processes to cover (`catalog.json`) |
| [`site/`](site/README.md) | The website, generated from `bundle/`, and the MCP server at `/mcp` |
| [`server.json`](server.json) | The server's entry for the [MCP Registry](https://registry.modelcontextprotocol.io) |
| [`skills/`](skills/README.md) | The agent skill `process-bible`, installed from here as a plugin (`.claude-plugin/`) or with the skills CLI, and served by the site as a zip: an agent finds, reads and compares processes, suggests candidates for a situation, sets one up and reviews the current way of working. Its catalog is built from `bundle/` |

Directories under `bundle/en/`: `processes/`, `problems/`, `compare/`, `combine/`, `start/`, `tools/` and `guides/`.

## Run the checks

Node.js 22 or later.

```bash
cd tools
npm ci
./build-figures
./build-index
./build-skill
npm test
./check-bundle
./check-skill
```

`check-bundle` prints one line per problem, with the file, the line and how to fix it. `build-index` writes every `index.md`, each page's `## Sources` section, and the lists of processes on the problem pages, and `build-figures` writes the SVGs that have a source in `tools/figures/`, so do not edit those by hand. Commit what `build-index` changes together with the page. `./check-bundle --strict` also fails on what has to be finished before publishing: links to processes that have no page yet, starter kits marked `planned`, and problems that no process names.

`build-skill` writes the catalog the agent skill carries, `skills/process-bible/references/catalog/`, from the pages. It is committed because installing the skill copies it from this repository, and `check-skill` fails when it is out of date. Run it after `build-index` and commit what it changes; do not edit the catalog by hand.

After rebasing onto other people's pages, run `./build-index` and `./build-skill` again. If a rebase conflicts in an `index.md`, in the list on a problem page or in the skill's catalog, keep either side and run both.

## Writing a page

Read [Writing a process page](bundle/en/guides/authoring.md) first, and [Writing a comparison or combination page](bundle/en/guides/authoring-comparisons.md) for a page about two or more processes. The keys, vocabularies and section order of each page type are defined in [`tools/lib/schema.js`](tools/lib/schema.js), and the word lists in [`tools/style.yaml`](tools/style.yaml).

- **Sources.** List them under `x-pb-sources` and cite them as `[^key]`. Cite only what you opened and read. `kind` is `primary` (the proposer's or vendor's own material), `field` (a study or experience report) or `commentary`.
- **Evidence.** In the sections that judge a process, every paragraph, list item and table row either cites a source or starts with `**Our reading:**`. In a table, a cell may start with it.
- **Relations.** `x-pb-relations` may point at a process in `catalog.json` that has no page yet. Write `used-with`, `alternative-to` and `confused-with` on one of the two pages only.
- **Starter kits.** `x-pb-kit` is the id of a page in `start/`, `planned`, `{ see: <process id> }` for a process started as part of another, or `{ none: "why there is nothing to start" }`.
- **Figures.** An SVG beside the page, named `<page>.svg` or `<page>-<what>.svg`, drawn as [the diagram grammar](bundle/en/guides/diagram-grammar.md) describes. It declares what it shows and uses the shared style. Give it alt text and say in a paragraph what it shows. Leave room around labels: the [site checks](site/README.md#check-it) measure them in a wide font.
- **Words.** Plain English, sentences of 50 words or fewer. To show a phrase the checks reject, put it in quotation marks or code.
- **Quotations.** Write in your own words. Quote briefly and name the source. Do not copy diagrams.

## CI

A push to `main` and every pull request run the tests, `check-bundle` and `check-skill`, build and check the site, audit the npm dependencies and scan the code with [CodeQL](.github/workflows/codeql.yml). To check a change locally, run the commands under [Run the checks](#run-the-checks) and `npm audit --package-lock-only --audit-level=high` in `tools/` and `site/`. The site's commands are in [`site/README.md`](site/README.md).

## Contributing

[Open an issue](https://github.com/koedame/process-bible/issues/new/choose) when a page is wrong, a source does not say what the page claims or something is missing. Pull requests from outside are not accepted for now. See [CONTRIBUTING.md](CONTRIBUTING.md), and report security problems as the [security policy](SECURITY.md) says.

## Disclaimer and trademarks

The catalog is a summary of public sources and our reading of them, without warranty. Process, product and company names are the property of their owners and are used only to identify them. This project is not affiliated with or endorsed by any of them. See the [trademark notices](https://process-bible.koeda.me/about/#trademarks).

## License

The text and figures under `bundle/` are released under CC BY 4.0 (see [`LICENSE-CONTENT`](LICENSE-CONTENT)), except the template files of the starter kits, which are the files in the folders under `bundle/en/start/`. Those, the code and the skill files are released under the MIT License (see [`LICENSE`](LICENSE)).
