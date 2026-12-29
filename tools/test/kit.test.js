import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { readText } from '../lib/load.js';
import { assertFinding, build, check, edit, read, validBundle, write } from './helpers.js';

const parent = 'processes/kanban-method.md';
const child = 'processes/scrum.md';
const at = `en/${child}`;

function sharing(kit = '{ see: kanban-method }') {
  const dir = validBundle();
  const page = read(dir, parent)
    .replace('title: Kanban Method', 'title: Scrum')
    .replace('x-pb-id: kanban-method', 'x-pb-id: scrum')
    .replace('- to: scrum\n    type: used-with', '- to: kanban-method\n    type: alternative-to')
    .replace('](kanban-method.svg)', '](scrum.svg)')
    .replace('x-pb-kit: planned', () => `x-pb-kit: ${kit}`);
  write(dir, child, page);
  write(dir, 'processes/scrum.svg', read(dir, 'processes/kanban-method.svg'));
  build(dir);
  return dir;
}

function writeKit(dir, body) {
  edit(dir, parent, 'x-pb-kit: planned', 'x-pb-kit: kanban-method');
  write(dir, 'start/kanban-method.md', `---
type: Starter Kit
title: Start Kanban
description: A board and a limit.
x-pb-id: kanban-method
x-pb-process: kanban-method
x-pb-reviewed: 2026-12-26
---
${body}
`);
  build(dir);
}

const codes = (findings) => findings.filter((f) => f.path === at).map((f) => f.code);

test('when a process takes its kit from a process whose kit is planned, only that process is held back from publishing', () => {
  const dir = sharing();
  assert.deepEqual(check(dir), []);
  const strict = check(dir, { strict: true });
  assertFinding(strict, 'planned-kit', { path: `en/${parent}`, message: /before publishing/ });
  assert.ok(!codes(strict).includes('planned-kit'));
});

test('when the shared kit links to the process that points at it, it is accepted', () => {
  const dir = sharing();
  writeKit(dir, 'Add [Scrum](../processes/scrum.md) once the board is up.');
  assert.ok(!codes(check(dir, { strict: true })).length);
});

test('when the shared kit has no link to the process that points at it, it is reported', () => {
  const dir = sharing();
  writeKit(dir, 'Draw the board for [the method](../processes/kanban-method.md).');
  assertFinding(check(dir), 'kit-without-link', { path: at, message: /start\/kanban-method\.md .*\.\.\/processes\/scrum\.md/ });
});

test('when a kit is taken from a process with no page, it is reported', () => {
  assertFinding(check(sharing('{ see: lean }')), 'unknown-process', { path: at, message: /processes\/lean\.md/ });
});

test('when a kit is taken from the page itself, it is reported', () => {
  assertFinding(check(sharing('{ see: scrum }')), 'self-kit', { path: at, message: /from itself/ });
});

test('when a kit is taken from a process with nothing to start, it is reported', () => {
  const dir = sharing();
  edit(dir, parent, 'x-pb-kit: planned', 'x-pb-kit: { none: "It is a set of values." }');
  assertFinding(check(dir), 'unshared-kit', { path: at, message: /no kit of its own/ });
});

test('when a kit is taken from a process that takes its own from another, it is reported', () => {
  const dir = sharing();
  edit(dir, parent, 'x-pb-kit: planned', 'x-pb-kit: { see: scrum }');
  assertFinding(check(dir), 'unshared-kit', { path: at, message: /no kit of its own/ });
});

test('when a kit mapping has both see and none, it is reported', () => {
  const dir = sharing('{ see: kanban-method, none: "It is a set of values." }');
  assertFinding(check(dir), 'bad-value', { path: at, message: /exactly one of "none" or "see"/ });
});

test('when a starter kit lists sources in its frontmatter, it is reported', () => {
  const dir = validBundle();
  writeKit(dir, 'Draw the board.');
  edit(dir, 'start/kanban-method.md', 'x-pb-reviewed: 2026-12-26\n', 'x-pb-reviewed: 2026-12-26\nx-pb-sources: []\n');
  assertFinding(check(dir), 'unknown-key', { path: 'en/start/kanban-method.md', message: /x-pb-sources/ });
});

test('when two templates use one action, they use the same major version', () => {
  const root = fileURLToPath(new URL('../../bundle/en/start', import.meta.url));
  const majors = new Map();
  for (const rel of readdirSync(root, { recursive: true }).filter((name) => /\.ya?ml$/.test(name))) {
    for (const [, action, major] of readText(join(root, rel)).matchAll(/uses:\s*([\w./-]+)@v(\d+)/g)) {
      majors.set(action, (majors.get(action) ?? new Set()).add(major));
    }
  }
  assert.ok(majors.size > 0);
  assert.deepEqual([...majors].filter(([, found]) => found.size > 1).map(([action, found]) => `${action}: v${[...found].join(', v')}`), []);
});

test('when a template is a GitHub Actions workflow, it states the permissions of its token', () => {
  const root = fileURLToPath(new URL('../../bundle/en/start', import.meta.url));
  const workflows = readdirSync(root, { recursive: true })
    .filter((name) => /\.ya?ml$/.test(name))
    .map((name) => [name, readText(join(root, name))])
    .filter(([, text]) => /^\s+runs-on:/m.test(text));
  assert.ok(workflows.length > 0);
  assert.deepEqual(workflows.filter(([, text]) => !/^permissions:/m.test(text)).map(([name]) => name), []);
});

test('when a kit asks an agent to create a GitHub Actions workflow, it says which permissions to give', () => {
  const root = fileURLToPath(new URL('../../bundle/en/start', import.meta.url));
  const steps = readdirSync(root)
    .filter((name) => name.endsWith('.md'))
    .flatMap((name) => [...readText(join(root, name)).matchAll(/```text\n([\s\S]*?)```/g)]
      .flatMap(([, prompt]) => prompt.split(/\n(?=\d+\. )/))
      .filter((step) => /(create|add)\s+\.github\/workflows\/|\.github\/workflows\/\S+[\s\S]*create it/i.test(step))
      .map((step) => [name, step]));
  assert.ok(steps.length > 0);
  assert.deepEqual(steps.filter(([, step]) => !/permissions? contents: read/.test(step.replace(/\s+/g, ' '))).map(([name]) => name), []);
});

test('when a kit asks an agent to run checks on release branches, it keeps jobs that deploy or use secrets out', () => {
  const root = fileURLToPath(new URL('../../bundle/en/start', import.meta.url));
  const steps = readdirSync(root)
    .filter((name) => name.endsWith('.md'))
    .flatMap((name) => readText(join(root, name)).split('\n').filter((line) => /^\d+\. .*\bmain, .*release\/\*\*/.test(line)).map((line) => [name, line]));
  assert.ok(steps.length > 0);
  assert.deepEqual(steps.filter(([, line]) => !/deploys, publishes or uses secrets, leave it as it is/.test(line)).map(([name]) => name), []);
});

test('when a workflow template deploys to an environment, its kit says to let only main deploy there', () => {
  const root = fileURLToPath(new URL('../../bundle/en/start', import.meta.url));
  const kits = readdirSync(root, { recursive: true })
    .filter((name) => /\.ya?ml$/.test(name) && /^\s+environment:/m.test(readText(join(root, name))))
    .map((name) => `${name.split(/[\\/]/)[0]}.md`);
  assert.ok(kits.length > 0);
  assert.deepEqual(kits.filter((name) => !readText(join(root, name)).includes('deployment branches of that environment, allow `main` only')), []);
});

test('when a template has a place for what people said, its kit says to keep the filled form private', () => {
  const root = fileURLToPath(new URL('../../bundle/en/start', import.meta.url));
  const kits = readdirSync(root, { recursive: true })
    .filter((name) => /[\\/].*\.md$/.test(name) && /(did and|did or|customers|they|user did and) said|their words|memorable quote/i.test(readText(join(root, name))))
    .map((name) => `${name.split(/[\\/]/)[0]}.md`);
  assert.ok(kits.length > 0);
  assert.deepEqual([...new Set(kits)].filter((name) => !/where only the team can read|out of the repository/.test(readText(join(root, name)))), []);
});
