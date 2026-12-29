import assert from 'node:assert/strict';
import { test } from 'node:test';
import { figureProblems } from '../../../tools/lib/figures.js';
import { loadCatalog } from '../../src/lib/catalog.js';
import { tiesOf } from '../../src/lib/map/around.js';
import { strategies } from '../../src/lib/map/branching.js';
import { cited } from '../../src/lib/map/cited.js';
import { FAMILY_TYPES } from '../../src/lib/map/families.js';
import { loops } from '../../src/lib/map/feedback.js';
import { mapFigures } from '../../src/lib/map/index.js';
import { layerTies } from '../../src/lib/map/layers.js';
import { mapModel } from '../../src/lib/map/model.js';

const data = loadCatalog();
const figures = mapFigures(data);
const { model } = figures;
const every = [figures.layers, figures.history, figures.feedback, figures.branching, ...figures.families, ...figures.around];

test('when the map is drawn from the catalog, every figure follows the rules for figures', () => {
  assert.deepEqual(
    every.flatMap((figure) => figureProblems(figure.svg).map((problem) => `${figure.title}: ${problem}`)),
    [],
  );
});

test('when a process is in the catalog, the layer map lists it once', () => {
  const listed = layerTies(model).flatMap((layer) => [...layer.crossing.map((c) => c.process.id), ...layer.inside.map((p) => p.id)]);
  assert.deepEqual(listed.sort(), data.sections.processes.map((page) => page.id).sort());
});

test('when two written processes are tied, each shows the other in the figure of its surroundings', () => {
  const drawn = new Set(figures.around.map((figure) => figure.id));
  for (const relation of model.relations) {
    for (const [from, to] of [[relation.from, relation.to], [relation.to, relation.from]]) {
      assert.ok(drawn.has(from), `${from} has no figure`);
      assert.ok(
        tiesOf(model, from).some((group) => group.type === relation.type && group.others.some((other) => other.id === to)),
        `${from} does not show ${to}`,
      );
    }
  }
});

test('when a process grew out of another or sits inside it, a family figure draws it and names the other', () => {
  const rows = figures.families.flatMap((figure) => figure.trees.flat());
  const drawn = new Set(rows.map((row) => row.process.id));
  for (const { from, to, type } of model.relations.filter((r) => FAMILY_TYPES.includes(r.type))) {
    const own = rows.filter((row) => row.process.id === from);
    assert.ok(own.length > 0, `${from} is not drawn`);
    assert.ok(drawn.has(to) || own.some((row) => row.extras.some((extra) => extra.includes(model.byId.get(to).title))), `${from} ${type} ${to}`);
  }
});

test('when a length or a branching rule is compared, its page still says it and names a source', () => {
  for (const row of [...loops(data), ...strategies(data)]) assert.ok(row.sources.length > 0, `${row.id} has no source`);
});

test('when a page no longer says what a comparison draws, building the map fails and names the page', () => {
  assert.throws(() => cited(data, 'sprint', 'A Sprint lasts exactly one hour'), /sprint\.md no longer says/);
  assert.throws(() => cited(data, 'no-such-process', 'anything'), /no page/);
});

test('when a relation points at a process that has no page yet, the map leaves it out', () => {
  const page = (id, relations) => ({ id, title: id, data: { 'x-pb-layer': 'code-flow', 'x-pb-origin': { year: 2000 }, 'x-pb-relations': relations } });
  const found = mapModel({ sections: { processes: [page('one', [{ to: 'two', type: 'used-with' }, { to: 'missing', type: 'derived-from' }]), page('two', [{ to: 'one', type: 'used-with' }])] } });
  assert.deepEqual(found.relations, [{ from: 'one', to: 'two', type: 'used-with' }]);
});
