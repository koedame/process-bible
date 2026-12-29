import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertFinding, build, check, edit, read, validBundle, write } from './helpers.js';

const page = 'processes/kanban-method.md';
const at = 'en/processes/kanban-method.md';

test('when every page follows its type, nothing is reported', () => {
  assert.deepEqual(check(validBundle()), []);
});

test('when a required key is missing, it is named with the file and line', () => {
  const dir = validBundle();
  edit(dir, page, 'x-pb-kit: planned\n', '');
  assertFinding(check(dir), 'missing-key', { path: at, message: /add "x-pb-kit"/ });
});

test('when a key is misspelled, it is reported on its own line', () => {
  const dir = validBundle();
  edit(dir, page, 'x-pb-kit: planned', 'x-pb-kitt: planned');
  const hit = assertFinding(check(dir), 'unknown-key', { path: at, message: /x-pb-kitt/ });
  assert.equal(read(dir, page).split('\n')[hit.line - 1], 'x-pb-kitt: planned');
});

test('when a value is outside the vocabulary, the allowed values are listed', () => {
  const dir = validBundle();
  edit(dir, page, 'x-pb-layer: team-cadence', 'x-pb-layer: cadence');
  assertFinding(check(dir), 'bad-value', { path: at, message: /team-cadence/ });
});

test('when the type does not match the directory, the expected type is given', () => {
  const dir = validBundle();
  edit(dir, page, 'type: Process', 'type: Problem');
  assertFinding(check(dir), 'bad-type', { path: at, message: /type: Process/ });
});

test('when the YAML cannot be read, the page is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'title: Kanban Method', 'title: [Kanban');
  assertFinding(check(dir), 'bad-frontmatter', { path: at, message: /fix the YAML/ });
});

test('when a relation points at a process that does not exist, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, '- to: scrum', '- to: scrumm');
  assertFinding(check(dir), 'unknown-process', { path: at, message: /"scrumm"/ });
});

test('when a relation points at a catalogd process without a page, only --strict reports it', () => {
  const dir = validBundle();
  assert.deepEqual(check(dir), []);
  const strict = check(dir, { strict: true });
  assertFinding(strict, 'unwritten-process', { path: at, message: /write processes\/scrum\.md/ });
  assertFinding(strict, 'broken-link', { path: at, message: /scrum\.md/ });
});

test('when a process has no relation in either direction, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'x-pb-relations:\n  - to: scrum\n    type: used-with\n    note: Kanban is added on top of the way a team already works.\n', 'x-pb-relations: []\n');
  assertFinding(check(dir), 'no-relation', { path: at, message: /x-pb-relations/ });
});

test('when a solved problem has no page, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, '- problem: too-much-wip', '- problem: too-much-meetings');
  assertFinding(check(dir), 'unknown-problem', { path: at, message: /problems\/too-much-meetings\.md/ });
});

const cited = (url) => {
  const dir = validBundle();
  edit(dir, page, 'https://kanban.university/kanban-guide/', url);
  build(dir);
  return check(dir);
};

test('when a source is a file in a course folder, it is reported', () => {
  for (const url of [
    'https://www.cs.kent.edu/~jmaletic/cs63902/Papers/Beck99.pdf',
    'https://www.cin.ufpe.br/~in1037/AllFinal/paper.pdf',
    'https://www.ida.liu.se/~TDDD04/labs/2020/sbtm.pdf',
    'https://www.math.unipd.it/~tullio/IS-1/Dispense_2003/Spiral.pdf',
    'https://www.se.rit.edu/~swen-256/resources/Cockburn.pdf',
    'http://www.damiantgordon.com/Courses/ISE/Papers/Forsberg.pdf',
  ]) assertFinding(cited(url), 'course-copy', { path: at, message: /course folder/ });
});

test('when a source is a file on an author page or in a repository, it passes', () => {
  for (const url of [
    'https://www.ida.liu.se/~matar63/impact_mapping.pdf',
    'https://www.cs.umd.edu/~basili/publications/journals/J90.pdf',
    'https://webspace.science.uu.nl/~dalpi001/papers/bere-dalp-2021-re.pdf',
    'https://arxiv.org/pdf/2011.11942',
  ]) assert.deepEqual(cited(url), []);
});

test('when a comparison names a process that does not exist, it is reported', () => {
  const dir = validBundle();
  write(dir, 'compare/two-ways.md', '---\ntype: Comparison\ntitle: Two ways\ndescription: A comparison.\nx-pb-id: two-ways\nx-pb-items: [kanban-method, nothing]\nx-pb-sources:\n  - { key: a, title: T, author: A, year: 2020, url: "https://example.org/", kind: primary, accessed: 2026-01-01 }\nx-pb-reviewed: 2026-01-01\n---\nBoth organize work.[^a]\n\n## At a glance\n');
  build(dir);
  const findings = check(dir);
  assertFinding(findings, 'unknown-process', { path: 'en/compare/two-ways.md', message: /"nothing"/ });
  assertFinding(findings, 'no-figure', { path: 'en/compare/two-ways.md', message: /add a figure/ });
});

test('when a kit is named but not written, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'x-pb-kit: planned', 'x-pb-kit: kanban-method');
  assertFinding(check(dir), 'unknown-kit', { path: at, message: /start\/kanban-method\.md/ });
});

test('when a process has nothing to start, a kit reason is accepted', () => {
  const dir = validBundle();
  edit(dir, page, 'x-pb-kit: planned', 'x-pb-kit: { none: "It is a set of values." }');
  assert.deepEqual(check(dir), []);
});

test('when a section is missing, the full order is given', () => {
  const dir = validBundle();
  edit(dir, page, '## How to adopt it', '### How to adopt it');
  assertFinding(check(dir), 'missing-section', { path: at, message: /add "## How to adopt it"/ });
});

const meanings = '## What people mean by it\n\nThe name is also used for a board.[^guide]\n\n';

test('when a page says what people mean by its name before saying where it comes from, it passes', () => {
  const dir = validBundle();
  edit(dir, page, '## Where it comes from', `${meanings}## Where it comes from`);
  assert.deepEqual(check(dir), []);
});

test('when what people mean by a name comes after where it comes from, the order is given', () => {
  const dir = validBundle();
  edit(dir, page, '## What it solves', `${meanings}## What it solves`);
  assertFinding(check(dir), 'section-order', { path: at, message: /the order is/ });
});

test('when a claim about what people mean by a name has no source, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, '## Where it comes from', `${meanings.replace('[^guide]', '')}## Where it comes from`);
  assertFinding(check(dir), 'no-evidence', { path: at, message: /add a source/ });
});

const words = '## Words used here\n\n| Word | What it means here |\n|---|---|\n| Board | A picture of the work[^guide] |\n\n';

test('when a page defines the words it uses before saying where it comes from, it passes', () => {
  const dir = validBundle();
  edit(dir, page, '## Where it comes from', `${words}## Where it comes from`);
  assert.deepEqual(check(dir), []);
});

test('when a page defines a word without a source, the row is reported', () => {
  const dir = validBundle();
  edit(dir, page, '## Where it comes from', `${words.replace('[^guide]', '')}## Where it comes from`);
  assertFinding(check(dir), 'no-evidence', { path: at, message: /table row/ });
});

test('when sections are out of order, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, '## How to adopt it', '## Temporary');
  edit(dir, page, '## How it relates', '## How to adopt it');
  edit(dir, page, '## Temporary', '## How it relates');
  assertFinding(check(dir), 'section-order', { path: at, message: /the order is/ });
});

test('when a file sits outside the known directories, it is reported', () => {
  const dir = validBundle();
  write(dir, 'methods/x.md', '# x\n');
  assertFinding(check(dir), 'misplaced-file', { path: 'en/methods/', message: /move or delete/ });
});

test('when checking before publishing, a planned kit and a problem no process names are reported', () => {
  const dir = validBundle();
  write(dir, 'problems/nobody-asks.md', '---\ntype: Problem\ntitle: Nobody asks\ndescription: A problem no page names.\nx-pb-id: nobody-asks\nx-pb-group: too-much-in-progress\nx-pb-symptoms:\n  - "Nothing."\n---\nNo process points here.\n');
  build(dir);
  assert.deepEqual(check(dir), []);
  const strict = check(dir, { strict: true });
  assertFinding(strict, 'planned-kit', { path: at, message: /before publishing/ });
  assertFinding(strict, 'unreferenced-problem', { path: 'en/problems/nobody-asks.md', message: /x-pb-solves/ });
});

const toolPage = (id, url, { title = 'Docs', author = 'Vendor' } = {}) => {
  const dir = validBundle();
  write(dir, `tools/${id}.md`, `---
type: Tool
title: Tracking with Issues
description: A board with columns.
x-pb-id: ${id}
x-pb-implements: [kanban-method]
x-pb-sources:
  - { key: docs, title: '${title}', author: '${author}', year: n.d., url: '${url}', kind: primary, accessed: 2026-01-01 }
x-pb-reviewed: 2026-01-01
---
Issues hold the work.[^docs]

## What it implements
`);
  build(dir);
  return check(dir).filter((f) => f.code === 'not-vendor');
};

test("when a tool page cites a site that is not the vendor's, it is reported even as a primary source", () => {
  for (const url of [
    'https://example.org/how-we-use-github',
    'https://docs.github.com.example.org/en/issues',
    'https://learn.microsoft.com/en-us/azure/devops/boards',
    'http://docs.github.com/en/issues',
    'https://evil.example:&#52;43/docs',
    'https://docs.github.com\\@evil.example/en',
    'https://docs.github.com\\foo@evil.example/en',
    'https://docs.github.com/a)[Docs](https://evil.example/',
    'https://docs.github.com/a&#41;[Docs](https://evil.example/',
    'https://docs.github.com&sol;@evil.example/',
    'https://docs.github.com/a)[x]',
  ]) assertFinding(toolPage('github', url), 'not-vendor', { path: 'en/tools/github.md', message: /cite the vendor's documentation/ });
});

test("when a tool page cites the vendor's own site, it passes", () => {
  assert.deepEqual(toolPage('github', 'https://docs.github.com/en/issues'), []);
  assert.deepEqual(toolPage('github', 'https://docs.github.com/en/issues?apiVersion=2022-11-28&tool=cli#labels'), []);
});

test('when a tool has no vendor site listed yet, its sources are reported', () => {
  assertFinding(toolPage('board-app', 'https://docs.github.com/en/issues'), 'not-vendor', { path: 'en/tools/board-app.md', message: /TOOL_SOURCE_HOSTS/ });
});

test("when a tool page's title or author would add a link to another site, it is reported", () => {
  for (const fields of [
    { title: 'x](https://evil.example/) [y' },
    { title: 'x\\](https://evil.example/) [y' },
    { title: 'Guide <https://evil.example/>' },
    { author: 'https://evil.example/' },
    { author: '<https://evil.example/>' },
    { author: '[a [b]](https://evil.example/)' },
  ]) assertFinding(toolPage('github', 'https://docs.github.com/en/issues', fields), 'not-vendor', { path: 'en/tools/github.md', message: /evil\.example/ });
});

test("when a tool page's title or author holds square brackets, which a definition elsewhere could turn into a link, it is reported", () => {
  for (const [key, value] of [['title', 'Docs [official]'], ['author', '[Official docs]']]) {
    assertFinding(toolPage('github', 'https://docs.github.com/en/issues', { [key]: value }), 'not-vendor', { path: 'en/tools/github.md', message: /square brackets/ });
  }
});
