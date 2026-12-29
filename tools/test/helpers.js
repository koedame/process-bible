import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { checkBundle } from '../lib/check.js';
import { figure as drawFigure, polygon } from '../lib/draw.js';
import { generated } from '../lib/generate.js';
import { loadBundle } from '../lib/load.js';

export const catalog = new Set(['kanban-method', 'scrum', 'lean']);

const figure = drawFigure({
  title: 'Work moving through a limited board',
  shows: ['wip-limit'],
  height: 60,
  body: [polygon([[10, 10], [90, 10], [90, 50], [10, 50]], 'wait-fill')],
});

const problem = (id, title) => `---
type: Problem
title: ${title}
description: Many things are started and few are finished.
x-pb-id: ${id}
x-pb-group: too-much-in-progress
x-pb-symptoms:
  - "We start a lot and finish little."
---
Work is started faster than it is finished.
`;

const process_ = `---
type: Process
title: Kanban Method
description: A method that limits work in progress to improve how services deliver.
x-pb-id: kanban-method
x-pb-kind: framework
x-pb-layer: team-cadence
x-pb-origin:
  by: [David J. Anderson]
  year: 2010
  source: guide
x-pb-relations:
  - to: scrum
    type: used-with
    note: Kanban is added on top of the way a team already works.
x-pb-solves:
  - problem: too-much-wip
    how: A limit stops new work until something finishes.
    evidence: origin
    source: guide
x-pb-does-not-solve:
  - problem: process-inconsistent
    how: It starts from current practice and prescribes none.
    evidence: reading
x-pb-fit:
  - when: { requirements: evolving }
    effect: fits
    why: Work can be reordered until it is started.
    evidence: reading
x-pb-ai-era:
  status: no-change-reported
  summary: The guide says nothing about AI agents.
  source: guide
x-pb-sources:
  - key: guide
    title: The Official Guide to the Kanban Method
    author: Kanban University
    year: 2026
    url: https://kanban.university/kanban-guide/
    kind: primary
    accessed: 2026-12-26
x-pb-kit: planned
x-pb-reviewed: 2026-12-26
---
The Kanban Method limits how much work is in progress. It is applied to the work a team already does.

## At a glance

![A board where each column has a limit on its cards](kanban-method.svg)

Each column of the board holds only a set number of cards, so a new card waits until one leaves.

## Where it comes from

Kanban University publishes the guide to the method.[^guide]

## What it solves

- Too much work in progress.[^guide]
- **Our reading:** it also shortens the wait between steps.

## What it does not solve

**Our reading:** it prescribes no engineering practice.

## When it fits, when it strains

| Situation | Effect |
|---|---|
| Requests arrive at any time[^guide] | fits |

## Strengths and weaknesses

**Our reading:** the start is cheap because roles stay as they are.

## How it goes wrong

**Our reading:** teams draw the board and never enforce a limit.

## How to adopt it

Draw the steps the work really passes through, then agree on a limit for each one.

## How it relates

It is often used with [Scrum](scrum.md).

## What changes with AI

The guide says nothing about AI agents.[^guide]

## Sources
`;

export function write(dir, rel, text) {
  const path = join(dir, 'en', rel);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
}

export const read = (dir, rel) => readFileSync(join(dir, 'en', rel), 'utf8');

export function edit(dir, rel, from, to) {
  const text = read(dir, rel);
  assert.ok(text.includes(from), `fixture ${rel} no longer contains: ${from}`);
  write(dir, rel, text.replace(from, () => to));
}

export function build(dir) {
  for (const [rel, content] of generated(loadBundle(dir).pages)) write(dir, rel, content);
}

const tempDirs = [];
process.on('exit', () => {
  for (const dir of tempDirs) rmSync(dir, { recursive: true, force: true });
});

export function tempDir(prefix) {
  const dir = mkdtempSync(join(tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

export function validBundle() {
  const dir = tempDir('pb-bundle-');
  write(dir, 'problems/too-much-wip.md', problem('too-much-wip', 'Too much at once'));
  write(dir, 'problems/process-inconsistent.md', problem('process-inconsistent', 'No consistent process'));
  write(dir, 'processes/kanban-method.md', process_);
  write(dir, 'processes/kanban-method.svg', figure);
  build(dir);
  return dir;
}

export const check = (dir, options = {}) => checkBundle(dir, { catalog, ...options }).findings;

export function assertFinding(findings, code, { path, message }) {
  const hit = findings.find((f) => f.code === code && f.path === path && message.test(f.message));
  assert.ok(hit, `expected ${code} at ${path} matching ${message}, got:\n${findings.map((f) => `${f.path}:${f.line}: ${f.code}: ${f.message}`).join('\n') || '(nothing)'}`);
  assert.ok(Number.isInteger(hit.line) && hit.line >= 1, 'a finding has a line number');
  assert.ok(!hit.message.includes('\n'), 'a finding is one line');
  return hit;
}
