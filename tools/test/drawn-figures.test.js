import assert from 'node:assert/strict';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import * as draw from '../lib/draw.js';
import { drawnFigures } from '../lib/drawn.js';
import { figureProblems } from '../lib/figures.js';
import { readText } from '../lib/load.js';

const bundle = fileURLToPath(new URL('../../bundle/en', import.meta.url));

for (const [rel, svg] of await drawnFigures()) {
  test(`when ${rel} differs from its source in tools/figures, it fails until build-figures is run`, () => {
    assert.equal(readText(join(bundle, rel)), svg, 'run `node tools/build-figures`');
  });

  test(`when ${rel} is drawn from its source, it passes the figure checks`, () => {
    assert.deepEqual(figureProblems(svg), []);
  });
}

test('when the diagram grammar names a part for a shape, the drawing library exports it', () => {
  const shapes = readText(join(bundle, 'guides/diagram-grammar.md')).split('\n## Shapes\n')[1].split('\n## ')[0];
  const parts = [...shapes.matchAll(/^\|[^|]*\|[^|]*\| `(\w+)`/gm)].map((match) => match[1]);
  assert.ok(parts.length > 0);
  assert.deepEqual(parts.filter((part) => typeof draw[part] !== 'function'), []);
});
