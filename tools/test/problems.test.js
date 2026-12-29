import assert from 'node:assert/strict';
import { rmSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { assertFinding, build, check, edit, read, validBundle } from './helpers.js';

const solved = 'problems/too-much-wip.md';
const unsolved = 'problems/process-inconsistent.md';

test('when a process says it solves a problem, the problem page lists it under "What helps" with its source', () => {
  const page = read(validBundle(), solved);
  assert.match(
    page,
    /## What helps\n\n\* \[Kanban Method\]\(\.\.\/processes\/kanban-method\.md\): A limit stops new work until something finishes\. From the proposer's own material: \[The Official Guide to the Kanban Method\]\(https:\/\/kanban\.university\/kanban-guide\/\)\.\n/,
  );
  assert.doesNotMatch(page, /## What does not solve it/);
});

test('when the claim is our reading, the list on the problem page says so', () => {
  const page = read(validBundle(), unsolved);
  assert.match(page, /## What does not solve it\n\n\* \[Kanban Method\]\(\.\.\/processes\/kanban-method\.md\): \*\*Our reading:\*\* It starts from current practice and prescribes none\.\n/);
});

test('when no process names a problem any more, build-index removes its list and leaves the page as written', () => {
  const dir = validBundle();
  const written = read(dir, solved).split('\n\n<!--')[0];
  rmSync(join(dir, 'en/processes/kanban-method.md'));
  build(dir);
  assert.equal(read(dir, solved), `${written}\n`);
});

test('when the list on a problem page is out of date, check-bundle asks for build-index', () => {
  const dir = validBundle();
  edit(dir, 'processes/kanban-method.md', 'A limit stops new work', 'A limit holds back new work');
  assertFinding(check(dir), 'stale-generated', { path: `en/${solved}`, message: /build-index/ });
  build(dir);
  assert.deepEqual(check(dir), []);
});

test('when the generated list holds merge conflict markers, build-index rewrites it', () => {
  const dir = validBundle();
  const clean = read(dir, solved);
  edit(dir, solved, '* [Kanban Method]', '<<<<<<< ours\n=======\n>>>>>>> theirs\n* [Kanban Method]');
  build(dir);
  assert.equal(read(dir, solved), clean);
});

test('when a problem page has sources, the list comes before them', () => {
  const dir = validBundle();
  edit(dir, solved, 'x-pb-symptoms:', 'x-pb-sources:\n  - { key: study, title: A study, author: A. Writer, year: 2020, url: "https://example.org/", kind: field, accessed: 2026-12-26 }\nx-pb-symptoms:');
  edit(dir, solved, 'Work is started faster than it is finished.', 'Work is started faster than it is finished.[^study]');
  build(dir);
  const page = read(dir, solved);
  assert.ok(page.indexOf('## What helps') < page.indexOf('## Sources'), page);
  assert.deepEqual(check(dir), []);
});

test('when a list heading is written by hand on a problem page, check-bundle rejects it', () => {
  const dir = validBundle();
  edit(dir, solved, 'Work is started faster than it is finished.', 'Work is started faster than it is finished.\n\n## What helps\n\nA limit.');
  assertFinding(check(dir), 'handwritten-process-list', { path: `en/${solved}`, message: /frontmatter/ });
});

test('when a problem page leaves a code block open, check-bundle reports that the list is inside it', () => {
  const dir = validBundle();
  edit(dir, solved, 'Work is started faster than it is finished.', 'Work is started faster than it is finished.\n\n```');
  build(dir);
  assertFinding(check(dir), 'unclosed-block', { path: `en/${solved}`, message: /generated list/ });
});

test('when a process cites a source inside "how", the problem page drops the marker without leaving a space', () => {
  const dir = validBundle();
  edit(dir, 'processes/kanban-method.md', 'until something finishes.', 'until something finishes [^guide].');
  build(dir);
  assert.match(read(dir, solved), /until something finishes\. From the proposer/);
});

test('when a source title ends with a backslash, the list on the problem page still links to it', () => {
  const dir = validBundle();
  edit(dir, 'processes/kanban-method.md', 'The Official Guide to the Kanban Method', 'The Guide\\');
  build(dir);
  assert.ok(read(dir, solved).includes('[The Guide\\\\](https://kanban.university/kanban-guide/)'));
});
