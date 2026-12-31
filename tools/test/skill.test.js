import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { TEMPLATE_LICENSE } from '../lib/schema.js';
import { checkSkill, skillFiles, writeCatalog } from '../lib/skill.js';
import { catalog, edit, tempDir, validBundle, write, read } from './helpers.js';

const tool = (name) => fileURLToPath(new URL(`../${name}`, import.meta.url));
const run = (name, args) => spawnSync(process.execPath, [tool(name), ...args], { encoding: 'utf8' });

const SKILL_MD = `---
name: process-bible
description: Consult, adopt and review ways of working.
license: MIT
---
# Process Bible

Read [the list](references/catalog/processes.md).
`;

function put(root, rel, text) {
  const path = join(root, rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
}

const CARD = 'references/catalog/processes/kanban-method.md';
const CARD_ON_DISK = `skills/process-bible/${CARD}`;
const KIT = 'references/catalog/kits/kanban-method.md';
const listed = { processes: [...catalog].map((id) => ({ id, name: id.toUpperCase() })) };
const skillFile = (root, rel) => skillFiles(root, listed).get(rel).toString('utf8');

function repo() {
  const root = tempDir('pb-repo-');
  cpSync(validBundle(), join(root, 'bundle'), { recursive: true });
  put(root, 'LICENSE', 'MIT License\n');
  put(root, 'skills/process-bible/LICENSE', 'MIT License\n');
  put(root, 'skills/process-bible/NOTICE.md', 'The catalog comes from Process Bible.\n');
  put(root, 'skills/process-bible/SKILL.md', SKILL_MD);
  put(root, 'catalog.json', JSON.stringify(listed));
  const bundle = join(root, 'bundle');
  const args = ['--catalog', join(root, 'catalog.json')];
  return { root, bundle, args, buildSkill: () => run('build-skill', [...args, root]), checkSkill: () => run('check-skill', [...args, root]), checkBundle: () => run('check-bundle', [...args, bundle]), buildIndex: () => run('build-index', [...args, bundle]) };
}

test('when the committed catalog is what build-skill wrote, check-skill and check-bundle exit 0', () => {
  const r = repo();
  assert.equal(r.buildSkill().status, 0);
  assert.equal(r.checkSkill().status, 0, r.checkSkill().stdout);
  assert.equal(r.checkBundle().status, 0, r.checkBundle().stdout);
});

test('when a page changes and build-skill has not run, the served card is new and check-skill names the committed one', () => {
  const r = repo();
  r.buildSkill();
  assert.match(skillFile(r.root, CARD), /then agree on a limit for each one\./);
  edit(r.bundle, 'processes/kanban-method.md', 'then agree on a limit for each one.', 'then set a limit.');
  assert.match(skillFile(r.root, CARD), /then set a limit\./);
  const result = r.checkSkill();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /catalog\/processes\/kanban-method\.md: differs from what bundle\/ gives; run \.\/build-skill/);
  r.buildSkill();
  assert.match(readFileSync(join(r.root, CARD_ON_DISK), 'utf8'), /then set a limit\./);
  assert.equal(r.checkSkill().status, 0, r.checkSkill().stdout);
});

test('when the root of the repository holds something a plugin loads, check-skill names it', () => {
  for (const rel of ['hooks/hooks.json', '.mcp.json', 'commands/go.md', 'agents/a.md', 'bin/run', 'settings.json', '.lsp.json', 'output-styles/x.md', 'monitors/monitors.json', 'themes/t.json', 'workflows/w.js', 'Hooks/hooks.json']) {
    const r = repo();
    r.buildSkill();
    put(r.root, rel, '{}\n');
    const result = r.checkSkill();
    assert.equal(result.status, 1, rel);
    assert.ok(result.stdout.includes(`${rel.split('/')[0]}: Claude Code would load it`), result.stdout);
  }
});

test('when skills/ holds a second skill, check-skill names it', () => {
  const r = repo();
  r.buildSkill();
  put(r.root, 'skills/other/SKILL.md', SKILL_MD);
  const result = r.checkSkill();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /^skills\/other: Claude Code would load it/m);
});

test('when the manifests only describe the plugin, check-skill passes', () => {
  const r = repo();
  r.buildSkill();
  put(r.root, '.claude-plugin/plugin.json', JSON.stringify({ name: 'p', description: 'd', version: '1.0.0', keywords: [] }));
  put(r.root, '.claude-plugin/marketplace.json', JSON.stringify({ name: 'm', plugins: [{ name: 'p', source: './', description: 'd' }] }));
  assert.equal(r.checkSkill().status, 0, r.checkSkill().stdout);
});

test('when a manifest declares a component or another source, check-skill names the key', () => {
  for (const [rel, manifest, expected] of [
    ['.claude-plugin/plugin.json', { name: 'p', hooks: {} }, /plugin\.json: "hooks"/],
    ['.claude-plugin/plugin.json', { name: 'p', mcpServers: './servers.json' }, /plugin\.json: "mcpServers"/],
    ['.claude-plugin/marketplace.json', { plugins: [{ name: 'p', source: './', commands: './extra' }] }, /marketplace\.json: plugins\[0\]: "commands"/],
    ['.claude-plugin/marketplace.json', { plugins: [{ name: 'p', source: './other' }] }, /marketplace\.json: plugins\[0\]: "source"/],
  ]) {
    const r = repo();
    r.buildSkill();
    put(r.root, rel, JSON.stringify(manifest));
    const result = r.checkSkill();
    assert.equal(result.status, 1, rel);
    assert.match(result.stdout, expected);
  }
});

test('when a manifest is not JSON, check-skill says so', () => {
  const r = repo();
  r.buildSkill();
  put(r.root, '.claude-plugin/plugin.json', '{');
  const result = r.checkSkill();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /plugin\.json: is not valid JSON/);
});

test('when the skill holds a symbolic link, check-skill names it', () => {
  for (const rel of ['references/catalog/extra.md', 'references/extra.md', 'references/more']) {
    const r = repo();
    r.buildSkill();
    mkdirSync(join(r.root, 'skills/process-bible/references'), { recursive: true });
    symlinkSync(join(r.root, 'bundle'), join(r.root, 'skills/process-bible', rel));
    const result = r.checkSkill();
    assert.equal(result.status, 1);
    assert.ok(result.stdout.includes(`skills/process-bible/${rel}: must be a plain file`), result.stdout);
  }
});

test('when the committed catalog holds a card for a page that is gone, check-skill names it and build-skill removes it', () => {
  const r = repo();
  r.buildSkill();
  const gone = 'skills/process-bible/references/catalog/processes/gone.md';
  put(r.root, gone, '# Gone\n');
  assert.match(r.checkSkill().stdout, /processes\/gone\.md: differs from what bundle\/ gives/);
  r.buildSkill();
  assert.equal(existsSync(join(r.root, gone)), false);
  assert.equal(r.checkSkill().status, 0, r.checkSkill().stdout);
});

test('when a catalog written earlier is still on disk, the skill takes none of it', () => {
  const r = repo();
  put(r.root, 'skills/process-bible/references/catalog/processes/gone.md', '# Gone\n');
  put(r.root, CARD_ON_DISK, '# An old card\n');
  const files = skillFiles(r.root, listed);
  assert.equal(files.has('references/catalog/processes/gone.md'), false);
  assert.match(files.get(CARD).toString('utf8'), /^# Kanban Method\n/);
});

test('when build-index runs on a repository with a skill, it writes no catalog into the skill', () => {
  const r = repo();
  assert.equal(r.buildIndex().status, 0);
  assert.equal(existsSync(join(r.root, 'skills/process-bible/references')), false);
});

test('when a process page gets no card, check-skill names the page', () => {
  const r = repo();
  put(r.bundle, 'en/processes/broken.md', 'no frontmatter\n');
  const result = r.checkSkill();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /processes\/broken\.md: missing; bundle\/en\/processes\/broken\.md gets no card/);
});

test('when the skill is larger than the limit, check-skill says by how much', () => {
  const { root } = repo();
  writeCatalog(root, listed);
  const { findings } = checkSkill(root, listed, { maxBytes: 100 });
  assert.equal(findings.length, 1);
  assert.match(findings[0].message, /^\d+ bytes unpacked, over the limit of 100;/);
});

test('when the skill holds more files than the limit, check-skill says how many', () => {
  const { root } = repo();
  writeCatalog(root, listed);
  const count = skillFiles(root, listed).size;
  assert.deepEqual(checkSkill(root, listed, { maxFiles: count }).findings, []);
  const { findings } = checkSkill(root, listed, { maxFiles: count - 1 });
  assert.equal(findings.length, 1);
  assert.ok(findings[0].message.startsWith(`${count} files, over the limit of ${count - 1};`), findings[0].message);
});

test('when the skill has more than 512 files, check-skill fails', () => {
  const r = repo();
  const count = skillFiles(r.root, listed).size;
  for (let i = count; i <= 512; i += 1) put(r.root, `skills/process-bible/extra/${i}.txt`, 'x\n');
  const result = r.checkSkill();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /513 files, over the limit of 512;/);
});

test('when build-skill runs, the folder on disk holds exactly the files the site serves', () => {
  const r = repo();
  const result = r.buildSkill();
  assert.equal(result.status, 0, result.stderr);
  const files = skillFiles(r.root, listed);
  const folder = join(r.root, 'skills/process-bible');
  for (const [rel, data] of files) assert.ok(readFileSync(join(folder, rel)).equals(data), rel);
  assert.equal(readdirSync(folder, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).length, files.size);
});

test('when the repository has no skill, build-skill writes nothing and says so', () => {
  const root = tempDir('pb-none-');
  const result = run('build-skill', [root]);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /has no skills\/process-bible\/SKILL\.md/);
  assert.deepEqual(readdirSync(root), []);
});

test('when a process is in the bundle, the lists name it with its problems and the situations where it fits or strains', () => {
  const r = repo();
  assert.match(skillFile(r.root, 'references/catalog/processes.md'), /\* \[Kanban Method\]\(processes\/kanban-method\.md\) `kanban-method` \(framework\): A method that limits/);
  const problems = skillFile(r.root, 'references/catalog/problems.md');
  assert.match(problems, /`too-much-wip`: Too much at once[\s\S]*?"We start a lot and finish little\."[\s\S]*?- Addressed by: `kanban-method`/);
  assert.match(problems, /`process-inconsistent`: No consistent process[\s\S]*?- Named as not solving it: `kanban-method`/);
  assert.match(skillFile(r.root, 'references/catalog/situations.md'), /### requirements=evolving\n\n- Fits: `kanban-method`\n- Strains: none recorded/);
});

test('when a card states a claim, it says where the claim comes from and lists that source', () => {
  const card = skillFile(repo().root, 'references/catalog/processes/kanban-method.md');
  assert.match(card, /\* `too-much-wip`: A limit stops new work until something finishes\. \(the proposer's own material\)\[\^guide\]/);
  assert.match(card, /\* `process-inconsistent`: \*\*Our reading:\*\* It starts from current practice and prescribes none\./);
  assert.match(card, /## How to adopt it\n\nDraw the steps/);
  assert.match(card, /## How it goes wrong\n\n\*\*Our reading:\*\* teams draw the board/);
  assert.match(card, /\[\^guide\]: Kanban University \(2026\)\. \[The Official Guide to the Kanban Method\]\(https:\/\/kanban\.university\/kanban-guide\/\)/);
  assert.match(card, /This page as Markdown: https:\/\/process-bible\.koeda\.me\/processes\/kanban-method\.md/);
  assert.match(card, /used-with SCRUM \(no page yet\)/);
});

test('when a process has no starter kit yet, its card says to start from the adoption steps', () => {
  assert.match(skillFile(repo().root, 'references/catalog/processes/kanban-method.md'), /Starter kit: none yet; start from "How to adopt it" below/);
});

const BOARD_MD = '# Board\n\n```text\ndoing: 3\n```\n\nSee [the rules](rules.md).\n';

test('when a process has a starter kit, its Markdown templates are inside the kit file, word for word, and links to them point there', () => {
  const r = repo();
  edit(r.bundle, 'processes/kanban-method.md', 'x-pb-kit: planned', 'x-pb-kit: kanban-method');
  write(r.bundle, 'start/kanban-method.md', `---
type: Starter Kit
title: Start Kanban
description: A board and a limit.
x-pb-id: kanban-method
x-pb-process: kanban-method
x-pb-reviewed: 2026-12-26
---
## Before you start

Read [the page](../processes/kanban-method.md) and [the problem](../problems/too-much-wip.md).

## Templates

Copy [the board](kanban-method/board.md) and [the log](kanban-method/flow-log.csv).
`);
  write(r.bundle, 'start/kanban-method/board.md', BOARD_MD);
  write(r.bundle, 'start/kanban-method/flow-log.csv', 'item,started\n');
  assert.match(skillFile(r.root, 'references/catalog/processes/kanban-method.md'), /Starter kit: \[Start Kanban\]\(\.\.\/kits\/kanban-method\.md\)/);
  const kit = skillFile(r.root, 'references/catalog/kits/kanban-method.md');
  assert.ok(kit.includes(`## Templates\n\n${TEMPLATE_LICENSE}\n\n`), kit);
  assert.match(kit, /\[the page\]\(\.\.\/processes\/kanban-method\.md\)/);
  assert.match(kit, /\[the problem\]\(https:\/\/process-bible\.koeda\.me\/problems\/too-much-wip\.md\)/);
  assert.match(kit, /\[the board\]\(kanban-method\.md#file-boardmd\)/);
  assert.match(kit, /\[the log\]\(kanban-method\/flow-log\.csv\)/);
  assert.match(kit, /## Template files\n\n[^\n]+\n\n### File: board\.md\n\n````markdown\n/);
  assert.ok(kit.includes(`\n\`\`\`\`markdown\n${BOARD_MD}\`\`\`\`\n`), kit);
  const files = skillFiles(r.root, listed);
  assert.equal(files.has('references/catalog/kits/kanban-method/board.md'), false);
  assert.equal(files.get('references/catalog/kits/kanban-method/flow-log.csv').toString('utf8'), 'item,started\n');
  assert.match(skillFile(r.root, 'references/catalog/processes.md'), /kanban-method.*starter kit/);
  r.buildSkill();
  assert.equal(r.checkSkill().status, 0, r.checkSkill().stdout);
});

test('when a Markdown template cannot be given back exactly from a code block, check-skill says which', () => {
  const r = repo();
  addKit(r, 'Copy [the board](kanban-method/board.md).', { 'board.md': 'no newline at the end' });
  const result = r.checkSkill();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /bundle\/en\/start\/kanban-method\/board\.md: end the file with a newline/);
});

test('when SKILL.md is misnamed, links to a missing file or ships another license, check-skill says which', () => {
  const r = repo();
  put(r.root, 'skills/process-bible/SKILL.md', SKILL_MD.replace('name: process-bible', 'name: other').replace('processes.md)', 'nothing.md)'));
  put(r.root, 'skills/process-bible/LICENSE', 'Another license\n');
  const result = r.checkSkill();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /SKILL\.md: name must be "process-bible"/);
  assert.match(result.stdout, /SKILL\.md: references\/catalog\/nothing\.md does not exist/);
  assert.match(result.stdout, /LICENSE: must be the same text as the LICENSE/);
});

test('when the repository has no skill, check-skill stops instead of passing', () => {
  const r = repo();
  rmSync(join(r.root, 'skills'), { recursive: true });
  const result = r.checkSkill();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /SKILL\.md: missing/);
});

function addKit(r, body, templates = {}) {
  edit(r.bundle, 'processes/kanban-method.md', 'x-pb-kit: planned', 'x-pb-kit: kanban-method');
  write(r.bundle, 'start/kanban-method.md', `---
type: Starter Kit
title: Start Kanban
description: A board and a limit.
x-pb-id: kanban-method
x-pb-process: kanban-method
x-pb-reviewed: 2026-12-26
---
${body}
`);
  for (const [name, text] of Object.entries(templates)) write(r.bundle, `start/kanban-method/${name}`, text);
}

test('when a process takes its kit from another, its card links that kit as part of the other process', () => {
  const r = repo();
  addKit(r, 'Draw the board.');
  const card = read(r.bundle, 'processes/kanban-method.md');
  write(r.bundle, 'processes/scrum.md', card.replace('title: Kanban Method', 'title: Scrum').replace('x-pb-id: kanban-method', 'x-pb-id: scrum').replace('x-pb-kit: kanban-method', 'x-pb-kit: { see: kanban-method }'));
  assert.match(skillFile(r.root, 'references/catalog/processes/scrum.md'), /Starter kit: part of \[Kanban Method\]\(kanban-method\.md\): \[Start Kanban\]\(\.\.\/kits\/kanban-method\.md\)/);
  assert.match(skillFile(r.root, 'references/catalog/processes.md'), /`scrum` \([^)]*starter kit as part of `kanban-method`/);
});

test('when a kit template is a dot file, the skill ships it, and a .DS_Store beside it stays out', () => {
  const r = repo();
  addKit(r, 'Copy the settings.', { '.editorconfig': 'indent_size = 2\n', '.DS_Store': 'junk' });
  const files = skillFiles(r.root, listed);
  assert.equal(files.get('references/catalog/kits/kanban-method/.editorconfig').toString('utf8'), 'indent_size = 2\n');
  assert.equal(files.has('references/catalog/kits/kanban-method/.DS_Store'), false);
  r.buildSkill();
  assert.equal(r.checkSkill().status, 0, r.checkSkill().stdout);
});

test('when a fit holds only under two conditions, the situations list names the other condition', () => {
  const r = repo();
  edit(r.bundle, 'processes/kanban-method.md', 'when: { requirements: evolving }', 'when: { requirements: evolving, team-count: one }');
  assert.equal(r.buildIndex().status, 0);
  const list = skillFile(r.root, 'references/catalog/situations.md');
  assert.match(list, /### requirements=evolving\n\n- Fits: `kanban-method` \(only with `team-count=one`\)\n/);
  assert.match(list, /### team-count=one\n\n- Fits: `kanban-method` \(only with `requirements=evolving`\)\n/);
});

test('when a kit shows an HTML comment inside a code block, the skill keeps it and drops only real comments', () => {
  const r = repo();
  addKit(r, '<!-- note for the writer -->\n\n```markdown\n## Why\n<!-- say what changed -->\n```');
  const kit = skillFile(r.root, KIT);
  assert.match(kit, /## Why\n<!-- say what changed -->/);
  assert.doesNotMatch(kit, /note for the writer/);
});

test('when a page uses reference-style links, the card carries the address itself', () => {
  const r = repo();
  edit(r.bundle, 'processes/kanban-method.md', 'then agree on a limit for each one.', 'then agree on a limit for [each problem][prob].');
  edit(r.bundle, 'processes/kanban-method.md', '## At a glance', '[prob]: ../problems/too-much-wip.md\n\n## At a glance');
  assert.match(skillFile(r.root, CARD), /\[each problem\]\(https:\/\/process-bible\.koeda\.me\/problems\/too-much-wip\.md\)/);
});

test('when a kit links from the root of the bundle, the link resolves in the skill', () => {
  const r = repo();
  addKit(r, 'Read [the page](/processes/kanban-method.md) and [the problem](/problems/too-much-wip.md).');
  const kit = skillFile(r.root, KIT);
  assert.match(kit, /\[the page\]\(\.\.\/processes\/kanban-method\.md\)/);
  assert.match(kit, /\[the problem\]\(https:\/\/process-bible\.koeda\.me\/problems\/too-much-wip\.md\)/);
  r.buildSkill();
  assert.equal(r.checkSkill().status, 0, r.checkSkill().stdout);
});

test('when a list in the frontmatter has an empty item, check-bundle reports it instead of crashing', () => {
  const r = repo();
  for (const key of ['x-pb-solves', 'x-pb-does-not-solve', 'x-pb-fit', 'x-pb-relations', 'x-pb-sources']) {
    edit(r.bundle, 'processes/kanban-method.md', `${key}:\n`, `${key}:\n  -\n`);
  }
  const result = r.checkBundle();
  assert.equal(result.status, 1, result.stderr);
  assert.doesNotMatch(result.stderr, /TypeError/);
  assert.match(result.stdout, /kanban-method\.md/);
  assert.doesNotMatch(r.checkSkill().stderr, /TypeError/);
});

test('when a source is cited only right before a colon, the card still lists it', () => {
  const r = repo();
  edit(r.bundle, 'processes/kanban-method.md', 'then agree on a limit for each one.', 'then do as the guide says[^guide]: agree on a limit.');
  edit(r.bundle, 'processes/kanban-method.md', "how: A limit stops new work until something finishes.\n    evidence: origin\n    source: guide", 'how: A limit stops new work.\n    evidence: reading');
  edit(r.bundle, 'processes/kanban-method.md', '  summary: The guide says nothing about AI agents.\n  source: guide\n', '  summary: Nothing is said about AI agents.\n');
  assert.match(skillFile(r.root, CARD), /\n\[\^guide\]: Kanban University/);
});

const sourced = `x-pb-sources:
  - key: guide
    title: The Official Guide to the Kanban Method
    author: Kanban University
    year: 2026
    url: https://kanban.university/kanban-guide/
    kind: primary
    accessed: 2026-12-26
x-pb-reviewed: 2026-12-26`;

function addPagesOverProcesses(r) {
  write(r.bundle, 'compare/kanban-vs-scrum.md', `---
type: Comparison
title: Kanban and Scrum
description: One limits open work, the other fixes a period.
x-pb-id: kanban-vs-scrum
x-pb-items: [kanban-method, scrum]
${sourced}
---
## Side by side

Kanban limits open work.[^guide] See [the card](../processes/kanban-method.md) and ![the figure](kanban-vs-scrum.svg).
`);
  write(r.bundle, 'combine/kanban-with-scrum.md', `---
type: Combination
title: Scrum with a limit
description: A limit inside a sprint.
x-pb-id: kanban-with-scrum
x-pb-items: [scrum, kanban-method]
x-pb-verdict: works-together
${sourced}
---
## Who covers what

The limit covers flow.[^guide] Compare them in [the comparison](../compare/kanban-vs-scrum.md).
`);
  write(r.bundle, 'tools/board-app.md', `---
type: Tool
title: Tracking with Board App
description: A board with columns.
x-pb-id: board-app
x-pb-implements: [kanban-method]
${sourced}
---
## What it implements

Columns with limits.[^guide]
`);
}

const COMPARE = 'references/catalog/compare/kanban-vs-scrum.md';
const COMBINE = 'references/catalog/combine/kanban-with-scrum.md';
const TOOL = 'references/catalog/tools/board-app.md';
const TOGETHER = 'references/catalog/together.md';

test('when the bundle has comparison, combination and tool pages, the skill carries each with its sources and every link resolves', () => {
  const r = repo();
  addPagesOverProcesses(r);
  const compare = skillFile(r.root, COMPARE);
  assert.match(compare, /^# Kanban and Scrum\n/);
  assert.match(compare, /This page as Markdown: https:\/\/process-bible\.koeda\.me\/compare\/kanban-vs-scrum\.md/);
  assert.match(compare, /\[the card\]\(\.\.\/processes\/kanban-method\.md\) and the figure\./);
  assert.match(compare, /\[\^guide\]: Kanban University \(2026\)\. \[The Official Guide to the Kanban Method\]\(https:\/\/kanban\.university\/kanban-guide\/\)/);
  assert.match(skillFile(r.root, COMBINE), /\[the comparison\]\(\.\.\/compare\/kanban-vs-scrum\.md\)/);
  assert.match(skillFile(r.root, COMBINE), /These work together\./);
  assert.match(skillFile(r.root, TOOL), /Columns with limits\./);
  r.buildSkill();
  assert.equal(r.checkSkill().status, 0, r.checkSkill().stdout);
});

test('when a process appears on a comparison, combination or tool page, its card and the list of those pages name it', () => {
  const r = repo();
  addPagesOverProcesses(r);
  const card = skillFile(r.root, 'references/catalog/processes/kanban-method.md');
  assert.match(card, /## Comparisons, combinations and tools\n\n\* Comparison: \[Kanban and Scrum\]\(\.\.\/compare\/kanban-vs-scrum\.md\)\n\* Combination: \[Scrum with a limit\]\(\.\.\/combine\/kanban-with-scrum\.md\)\n\* Tool: \[Tracking with Board App\]\(\.\.\/tools\/board-app\.md\)/);
  const list = skillFile(r.root, TOGETHER);
  assert.match(list, /## Comparisons\n\n\* \[Kanban and Scrum\]\(compare\/kanban-vs-scrum\.md\) \(`kanban-method`, `scrum`\): One limits open work/);
  assert.match(list, /## Combinations\n\n\* \[Scrum with a limit\]\(combine\/kanban-with-scrum\.md\) \(`scrum`, `kanban-method`; work together\):/);
  assert.match(list, /## Tools\n\n\* \[Tracking with Board App\]\(tools\/board-app\.md\) \(`kanban-method`\):/);
});

test('when no page sets a process beside others, its card and the list of those pages say there is none', () => {
  const r = repo();
  assert.match(skillFile(r.root, 'references/catalog/processes/kanban-method.md'), /## Comparisons, combinations and tools\n\nThe catalog has none that names it\./);
  assert.match(skillFile(r.root, TOGETHER), /## Comparisons\n\nnone\n\n## Combinations\n\nnone\n\n## Tools\n\nnone/);
});

test('when a process page weighs strengths and weaknesses, the card carries them so that two cards can be set side by side', () => {
  assert.match(skillFile(repo().root, 'references/catalog/processes/kanban-method.md'), /## Strengths and weaknesses\n\n\*\*Our reading:\*\* the start is cheap/);
});

test('when a process page has a table of where it fits and strains, the card carries the table and not only the rows the chooser weighs', () => {
  const r = repo();
  edit(r.bundle, 'processes/kanban-method.md', '| Requests arrive at any time[^guide] | fits |', '| Requests arrive at any time[^guide] | fits |\n| Nobody can change the order of work | strains |');
  const card = skillFile(r.root, CARD);
  assert.match(card, /## When it fits, when it strains\n\n\| Situation \| Effect \|\n\|---\|---\|\n\| Requests arrive at any time\[\^guide\] \| fits \|\n\| Nobody can change the order of work \| strains \|/);
  assert.match(card, /## The rows the chooser weighs\n\n\* Fits `requirements=evolving`: \*\*Our reading:\*\* Work can be reordered until it is started\./);
  assert.doesNotMatch(card, /## Strains\n\nThe page records none\./);
});

test('when a process page says what it solves and does not solve, the card carries both sections whole and not only the lines tied to a problem', () => {
  const r = repo();
  edit(r.bundle, 'processes/kanban-method.md', '## What it does not solve\n\n', '## What it does not solve\n\nNobody is told what is worth building.\n\n');
  const card = skillFile(r.root, CARD);
  assert.match(card, /## What it solves\n\n/);
  assert.match(card, /## What it does not solve\n\nNobody is told what is worth building\./);
  assert.match(card, /## Problems it addresses\n\n\* `too-much-wip`/);
  assert.match(card, /## Problems it is named as not solving\n\n\* `process-inconsistent`/);
});

test('when a process page defines the words it uses, the card carries the definitions', () => {
  const r = repo();
  edit(r.bundle, 'processes/kanban-method.md', '## Where it comes from', '## Words used here\n\n| Word | What it means here |\n|---|---|\n| Board | A picture of the work[^guide] |\n\n## Where it comes from');
  assert.match(skillFile(r.root, CARD), /## Words used here\n\n\| Word \| What it means here \|\n\|---\|---\|\n\| Board \| A picture of the work\[\^guide\] \|/);
});

test('when the catalog leaves a candidate out, the skill carries its name and the reason', () => {
  const r = repo();
  put(r.bundle, 'en/guides/inclusion.md', '---\ntype: Guide\ntitle: What gets in\nx-pb-id: inclusion\n---\nCriteria.\n\n## Watch list\n\n* **FinOps:** No independent record.\n<!-- end -->\n\n## Not included\n\n* **RACI matrix:** A table format.\n');
  const list = skillFile(r.root, 'references/catalog/left-out.md');
  assert.match(list, /## Watch list\n\n\* \*\*FinOps:\*\* No independent record\.\n/);
  assert.match(list, /## Not included\n\n\* \*\*RACI matrix:\*\* A table format\./);
  assert.doesNotMatch(list, /<!--/);
  assert.match(list, /on the site: https:\/\/process-bible\.koeda\.me\/about\/\n/);
});

test('when a candidate is covered on a process page, the skill links its card from the left-out list', () => {
  const r = repo();
  put(r.bundle, 'en/guides/inclusion.md', '---\ntype: Guide\ntitle: What gets in\nx-pb-id: inclusion\n---\nCriteria.\n\n## Covered on another page\n\n* **Kanban board:** Counted under [Kanban Method](../processes/kanban-method.md). The same method.\n');
  const list = skillFile(r.root, 'references/catalog/left-out.md');
  assert.match(list, /\* \*\*Kanban board:\*\* Counted under \[Kanban Method\]\(processes\/kanban-method\.md\)\. The same method\./);
  r.buildSkill();
  assert.equal(r.checkSkill().status, 0);
});

test('when a process has a starter kit, the kit file gives the address of its page on the site, which is under start and not kits', () => {
  const r = repo();
  addKit(r);
  assert.match(skillFile(r.root, KIT), /This page as Markdown: https:\/\/process-bible\.koeda\.me\/start\/kanban-method\.md\n/);
});

test('when a comparison page gets no file in the skill, check-skill names the page', () => {
  const r = repo();
  put(r.bundle, 'en/compare/Broken Name.md', 'no frontmatter\n');
  const result = r.checkSkill();
  assert.equal(result.status, 1);
  assert.match(result.stdout, /compare\/Broken Name\.md: missing; bundle\/en\/compare\/Broken Name\.md gets no file/);
});
