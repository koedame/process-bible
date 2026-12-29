import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertFinding, check, edit, validBundle } from './helpers.js';
import { loadStyle, styleProblems } from '../lib/style.js';

const style = loadStyle();
const codes = (text) => styleProblems(text, style).map((p) => p.code);

test('when a page uses a word that only decorates, it is reported with the word', () => {
  const dir = validBundle();
  edit(dir, 'processes/kanban-method.md', 'then agree on a limit', 'then leverage a limit');
  assertFinding(check(dir), 'ornament-word', { path: 'en/processes/kanban-method.md', message: /"leverage"/ });
});

test('when a decorating word is in the frontmatter, it is reported too', () => {
  const dir = validBundle();
  edit(dir, 'processes/kanban-method.md', 'A limit stops new work', 'A robust limit stops new work');
  assertFinding(check(dir), 'ornament-word', { path: 'en/processes/kanban-method.md', message: /x-pb-solves\[0\]\.how.*"robust"/ });
});

for (const text of ["In today's teams work arrives fast.", "It is not a board, it's a system.", 'This is not only fast but cheap.', 'When it comes to limits, start small.', 'It shows what happens, not how often.', 'The branches show where code is, not whether it works.', 'It solves a problem nobody has.', 'It scored 48.90% (Pass@3).']) {
  test(`when the text says ${JSON.stringify(text)}, it is reported as a stock phrasing`, () => {
    assert.ok(codes(text).includes('stock-phrase'));
  });
}

test('when a sentence has more than 50 words, it is reported', () => {
  assert.deepEqual(codes(`${'Work '.repeat(51).trim()}.`), ['long-sentence']);
  assert.deepEqual(codes(`${'Work '.repeat(50).trim()}.`), []);
});

test('when a paragraph has two dashes, it is reported', () => {
  assert.deepEqual(codes('Limits — the key part — come first.'), ['em-dashes']);
  assert.deepEqual(codes('Limits come first — then flow.'), []);
});

test('when a paragraph has an emoji, it is reported', () => {
  assert.deepEqual(codes('Ship it 🚀 today.'), ['emoji']);
});

test('when "best practice" has no source, it is reported', () => {
  assert.deepEqual(codes('This is a best practice.'), ['unsupported-best-practice']);
  assert.deepEqual(codes('The vendor calls it a best practice.[^a]'), []);
});

test('when a listed word is quoted, in code or part of an established term, it passes', () => {
  assert.deepEqual(codes('The book says "a seamless journey" here.'), []);
  assert.deepEqual(codes('Run `leverage` to see it.'), []);
  assert.deepEqual(codes('Draw a user journey map first.'), []);
  assert.deepEqual(codes('See [the paper](https://example.org/robust-landscape).'), []);
});

test('when a sentence sets data apart from a schematic, it passes', () => {
  assert.deepEqual(codes('The figure is a schematic, not measured data.'), []);
});
