import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertFinding, build, check, edit, read, validBundle, write } from './helpers.js';

const page = 'processes/kanban-method.md';
const at = 'en/processes/kanban-method.md';

for (const [name, from, to] of [
  ['a paragraph', '**Our reading:** teams draw the board', 'Teams draw the board'],
  ['a list item', '- **Our reading:** it also', '- It also'],
  ['a table row', 'Requests arrive at any time[^guide]', 'Requests arrive at any time'],
]) {
  test(`when ${name} makes a claim without a source or "Our reading:", it is reported on its line`, () => {
    const dir = validBundle();
    edit(dir, page, from, to);
    const hit = assertFinding(check(dir), 'no-evidence', { path: at, message: /\[\^key\].*Our reading/ });
    assert.ok(read(dir, page).split('\n')[hit.line - 1].includes(to.slice(-20)));
  });
}

test('when a table cell starts with "Our reading:", the row passes', () => {
  const dir = validBundle();
  edit(dir, page, '| Requests arrive at any time[^guide] | fits |', '| Requests arrive at any time | **Our reading:** fits |');
  assert.deepEqual(check(dir).filter((f) => f.code === 'no-evidence'), []);
});

test('when a footnote has no matching source, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'publishes the guide to the method.[^guide]', 'publishes the guide to the method.[^book]');
  assertFinding(check(dir), 'unknown-source', { path: at, message: /\[\^book\]/ });
});

test('when a listed source is cited nowhere, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'x-pb-kit: planned', '  - { key: spare, title: T, author: A, year: 2020, url: "https://example.org/", kind: primary, accessed: 2026-01-01 }\nx-pb-kit: planned');
  build(dir);
  assertFinding(check(dir), 'unused-source', { path: at, message: /"spare"/ });
});

test('when a claim from the originator cites commentary, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'kind: primary', 'kind: commentary');
  build(dir);
  assertFinding(check(dir), 'wrong-evidence', { path: at, message: /kind: primary/ });
});

test('when field evidence names no source, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'why: Work can be reordered until it is started.\n    evidence: reading', 'why: Work can be reordered until it is started.\n    evidence: field');
  assertFinding(check(dir), 'missing-key', { path: at, message: /x-pb-fit\[0\]\.source/ });
});

test('when the page is rebuilt, the Sources section lists every source as a footnote', () => {
  const dir = validBundle();
  assert.match(read(dir, page), /\[\^guide\]: Kanban University \(2026\)\. \[The Official Guide to the Kanban Method\]\(https:\/\/kanban\.university\/kanban-guide\/\)\. Primary source, accessed 2026-12-26\.\n$/);
});

test('when the Sources section or an index is edited by hand, it is reported as stale', () => {
  const dir = validBundle();
  edit(dir, page, 'Primary source, accessed', 'Accessed');
  edit(dir, 'processes/index.md', 'Kanban Method', 'Kanban');
  const findings = check(dir);
  assertFinding(findings, 'stale-generated', { path: at, message: /build-index/ });
  assertFinding(findings, 'stale-generated', { path: 'en/processes/index.md', message: /build-index/ });
  build(dir);
  assert.deepEqual(check(dir), []);
});

test('when a process cites no primary source, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'kind: primary', 'kind: field');
  build(dir);
  assertFinding(check(dir), 'no-primary-source', { path: at, message: /kind: primary/ });
});

test('when a source title ends in a note on what was read, it is reported', () => {
  const dir = validBundle();
  edit(dir, 'processes/kanban-method.md', 'title: The Official Guide to the Kanban Method', 'title: The Official Guide to the Kanban Method (catalogue record; not read)');
  build(dir);
  assertFinding(check(dir), 'title-note', { path: 'en/processes/kanban-method.md', message: /citing sentence/ });
});

test('when a quotation runs to two sentences, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'Kanban University publishes', '> Start with what you do now. Change in small steps.[^guide]\n\nKanban University publishes');
  assertFinding(check(dir), 'long-quote', { path: at, message: /one sentence/ });
});

test('when a quotation is one sentence, it passes', () => {
  const dir = validBundle();
  edit(dir, page, 'Kanban University publishes', '> Stop starting, start finishing.[^guide]\n\nKanban University publishes');
  assert.deepEqual(check(dir), []);
});

test('when a section follows Sources, rebuilding keeps it', () => {
  const dir = validBundle();
  write(dir, page, `${read(dir, page)}\n## Notes\n\nKept by hand.\n`);
  build(dir);
  assert.match(read(dir, page), /accessed 2026-12-26\.\n\n## Notes\n\nKept by hand\.\n$/);
  assertFinding(check(dir), 'unexpected-section', { path: at, message: /## Notes/ });
});

const unsourcedClaim = 'why: Guide says work can be reordered until it is started.\n    evidence: reading';

test('when a reading in a field reports what a listed author says and names no source, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'author: Kanban University', 'author: Sam Guide');
  edit(dir, page, 'why: Work can be reordered until it is started.\n    evidence: reading', unsourcedClaim);
  build(dir);
  assertFinding(check(dir), 'unsourced-attribution', { path: at, message: /Guide/ });
});

test('when that reading names its source, it passes', () => {
  const dir = validBundle();
  edit(dir, page, 'author: Kanban University', 'author: Sam Guide');
  edit(dir, page, 'why: Work can be reordered until it is started.\n    evidence: reading', `${unsourcedClaim}\n    source: guide`);
  build(dir);
  assert.deepEqual(check(dir), []);
});

test('when the text names a mark by black or white, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'Kanban University publishes', 'Each black dot is one item. Kanban University publishes');
  assertFinding(check(dir), 'stock-phrase', { path: at, message: /dark mode/ });
});
