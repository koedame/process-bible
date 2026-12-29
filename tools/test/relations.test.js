import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertFinding, check, edit, read, validBundle, write } from './helpers.js';

const older = 'processes/kanban-method.md';
const newer = 'processes/lean.md';

function twoProcesses({ type = 'derived-from', leanYear = 2011, back } = {}) {
  const dir = validBundle();
  const lean = read(dir, older)
    .replace('x-pb-id: kanban-method', 'x-pb-id: lean')
    .replace('year: 2010', `year: ${leanYear}`)
    .replace('- to: scrum\n    type: used-with', `- to: kanban-method\n    type: ${back ?? 'used-with'}`);
  write(dir, newer, lean);
  edit(dir, older, '- to: scrum\n    type: used-with', `- to: lean\n    type: ${type}`);
  return dir;
}

const codes = (dir, code) => check(dir).filter((f) => f.code === code);

for (const type of ['derived-from', 'reaction-to']) {
  test(`when a process is ${type} one that began later, it is reported`, () => {
    assertFinding(check(twoProcesses({ type })), 'relation-year-order', { path: `en/${older}`, message: /2010.*lean.*2011/ });
  });
}

test('when a process is derived from one of the same year, nothing is reported', () => {
  assert.deepEqual(codes(twoProcesses({ leanYear: 2010 }), 'relation-year-order'), []);
});

test('when a process is used with one that began later, nothing is reported', () => {
  assert.deepEqual(codes(twoProcesses({ type: 'used-with' }), 'relation-year-order'), []);
});

test('when the later year is that of an account of an older practice, nothing is reported', () => {
  const dir = twoProcesses({ type: 'reaction-to' });
  edit(dir, newer, '  year: 2011\n', '  year: 2011\n  year-of-account: true\n');
  assert.deepEqual(codes(dir, 'relation-year-order'), []);
});

test('when year-of-account is anything but true, it is reported', () => {
  const dir = validBundle();
  edit(dir, older, '  year: 2010\n', '  year: 2010\n  year-of-account: false\n');
  assertFinding(check(dir), 'bad-value', { path: `en/${older}`, message: /year-of-account/ });
});

for (const [type, back] of [['derived-from', 'derived-from'], ['derived-from', 'reaction-to'], ['part-of', 'part-of'], ['implements', 'implements']]) {
  test(`when one process is ${type} another and that one is ${back} the first, it is reported once`, () => {
    const found = codes(twoProcesses({ type, back, leanYear: 2010 }), 'relation-loop');
    assert.equal(found.length, 1);
    assert.match(found[0].message, /kanban-method|lean/);
  });
}

for (const [type, back] of [['derived-from', 'confused-with'], ['part-of', 'derived-from'], ['alternative-to', 'reaction-to']]) {
  test(`when the two sides say ${type} and ${back}, no loop is reported`, () => {
    assert.deepEqual(codes(twoProcesses({ type, back, leanYear: 2010 }), 'relation-loop'), []);
  });
}
