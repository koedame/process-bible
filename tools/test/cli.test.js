import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { catalog, edit, read, validBundle } from './helpers.js';

const tool = (name) => fileURLToPath(new URL(`../${name}`, import.meta.url));
const run = (name, args) => spawnSync(process.execPath, [tool(name), ...args], { encoding: 'utf8' });

function bundleWithCatalog() {
  const dir = validBundle();
  const file = join(dir, 'catalog.json');
  writeFileSync(file, JSON.stringify({ processes: [...catalog].map((id) => ({ id })) }));
  return { dir, args: ['--catalog', file, dir] };
}

test('when the bundle is clean, check-bundle exits 0', () => {
  const { args } = bundleWithCatalog();
  const result = run('check-bundle', args);
  assert.equal(result.status, 0, result.stdout);
  assert.match(result.stdout, /3 pages checked, 0 problems/);
});

test('when there is a problem, check-bundle prints file, line and fix on one line and exits 1', () => {
  const { dir, args } = bundleWithCatalog();
  edit(dir, 'processes/kanban-method.md', 'x-pb-layer: team-cadence', 'x-pb-layer: cadence');
  const result = run('check-bundle', args);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /en\/processes\/kanban-method\.md:\d+: bad-value: .*use one of: /);
});

test('when an argument is unknown, check-bundle exits 2 with the usage', () => {
  const result = run('check-bundle', ['--fix']);
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Usage:/);
});

test('when build-index runs twice, the second run writes nothing', () => {
  const { dir } = bundleWithCatalog();
  edit(dir, 'processes/kanban-method.md', 'Primary source, accessed', 'Accessed');
  assert.match(run('build-index', [dir]).stdout, /wrote processes\/kanban-method\.md\n1 file written/);
  assert.match(run('build-index', [dir]).stdout, /^0 files written/);
  assert.match(read(dir, 'processes/index.md'), /## How a team runs\n\n\* \[Kanban Method\]\(kanban-method\.md\)/);
});
