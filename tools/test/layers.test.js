import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { LAYERS } from '../lib/schema.js';

const file = (path) => readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8');
const layerOf = new Map(JSON.parse(file('tools/catalog.json')).processes.map((p) => [p.id, p.layer]));
const rows = file('bundle/en/guides/layers.md').split('\n').filter((line) => line.startsWith('| ')).slice(1).map((line) => line.split('|')[1].trim());

test('when a layer is added or renamed, the layers guide has one row for each, in the same order', () => {
  assert.deepEqual(rows, Object.values(LAYERS));
});

test('when a process moves to another layer, the layers guide no longer gives it as an example of the old one', () => {
  for (const [layer, label] of Object.entries(LAYERS)) {
    const row = file('bundle/en/guides/layers.md').split('\n').find((line) => line.startsWith(`| ${label} |`));
    const examples = [...row.matchAll(/processes\/([\w-]+)\.md/g)].map(([, id]) => id);
    assert.equal(examples.length, 3, label);
    for (const id of examples) assert.equal(layerOf.get(id), layer, id);
  }
});
