import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertFinding, build, check, edit, read, validBundle, write } from './helpers.js';

const pair = { compare: 'compare/two-ways.md', combine: 'combine/two-ways.md' };

const sections = {
  compare: `## Side by side

| Question | Kanban Method | Lean |
|---|---|---|
| What bounds the work? | A limit.[^kanban-guide] | **Our reading:** the pull of the next step. |

## Which one to pick

**Our reading:** pick Kanban for one team.

## How they relate

**Our reading:** one grew out of the other.

## What the choice leaves open

**Our reading:** neither says what to build.
`,
  combine: `## Who covers what

| Question | Kanban Method | Lean |
|---|---|---|
| What bounds the work? | A limit.[^kanban-guide] | **Our reading:** the pull of the next step. |

## Where they overlap

**Our reading:** both limit work.

## Where they pull apart

**Our reading:** one looks at a team, the other at a company.

## How to start

1. Draw the board.
`,
};

const page = (dir) => `---
type: ${dir === 'compare' ? 'Comparison' : 'Combination'}
title: Two ways
description: A limit on open work, and a view of the whole stream.
x-pb-id: two-ways
x-pb-items: [kanban-method, lean]
${dir === 'combine' ? 'x-pb-verdict: works-together\n' : ''}x-pb-sources:
  - key: kanban-guide
    title: The Official Guide to the Kanban Method
    author: Kanban University
    year: 2026
    url: https://kanban.university/kanban-guide/
    kind: primary
    accessed: 2026-12-26
x-pb-reviewed: 2026-12-26
---
The [Kanban Method](../processes/kanban-method.md) limits open work.[^kanban-guide] **Our reading:** [Lean](../processes/lean.md) looks at the whole stream.

## At a glance

![A board where each column has a limit on its cards](two-ways.svg)

Each column holds only a set number of cards, so a new card has to wait until another one leaves.[^kanban-guide]

${sections[dir]}
## Sources
`;

const bundleWith = (dir) => {
  const root = validBundle();
  const lean = read(root, 'processes/kanban-method.md')
    .replace('title: Kanban Method', 'title: Lean')
    .replace('x-pb-id: kanban-method', 'x-pb-id: lean')
    .replace('(kanban-method.svg)', '(lean.svg)');
  const figure = read(root, 'processes/kanban-method.svg');
  write(root, 'processes/lean.md', lean);
  write(root, 'processes/lean.svg', figure);
  write(root, `${dir}/two-ways.svg`, figure);
  write(root, pair[dir], page(dir));
  build(root);
  return root;
};

const about = (root, dir) => check(root).filter((f) => f.path === `en/${pair[dir]}`);

for (const dir of ['compare', 'combine']) {
  const path = `en/${pair[dir]}`;

  test(`when a ${dir} page cites each cell and links each process, it passes`, () => {
    assert.deepEqual(about(bundleWith(dir), dir), []);
  });

  test(`when one cell of a ${dir} table has no evidence and its neighbor has, the cell is reported`, () => {
    const root = bundleWith(dir);
    edit(root, pair[dir], '| **Our reading:** the pull of the next step. |', '| The pull of the next step. |');
    assertFinding(check(root), 'cell-without-evidence', { path, message: /cell 3 of the row "What bounds the work\?"/ });
  });

  test(`when the opening paragraph of a ${dir} page has no evidence, it is reported`, () => {
    const root = bundleWith(dir);
    edit(root, pair[dir], 'limits open work.[^kanban-guide] **Our reading:** [Lean]', 'limits open work. [Lean]');
    assertFinding(check(root), 'no-evidence', { path, message: /this paragraph/ });
  });

  test(`when the text of a ${dir} page never links to one of its processes, the item is reported`, () => {
    const root = bundleWith(dir);
    edit(root, pair[dir], '[Lean](../processes/lean.md)', 'Lean');
    assertFinding(check(root), 'unlinked-item', { path, message: /"lean"/ });
  });

  test(`when a ${dir} page cites a source that no process page cites, it is reported`, () => {
    const root = bundleWith(dir);
    edit(root, pair[dir], 'url: https://kanban.university/kanban-guide/', 'url: https://example.org/new');
    build(root);
    assertFinding(check(root), 'source-not-on-a-process-page', { path, message: /example\.org\/new/ });
  });

  test(`when a ${dir} page lacks one of its sections, it is reported`, () => {
    const root = bundleWith(dir);
    const gone = dir === 'compare' ? '## Which one to pick' : '## Where they pull apart';
    edit(root, pair[dir], `${gone}\n`, '');
    assert.ok(about(root, dir).some((f) => f.message.includes(gone.slice(3))), JSON.stringify(about(root, dir)));
  });
}
