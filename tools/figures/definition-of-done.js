import { text, line, timeAxis, timebox, gate, commit, reject, release, heldItems, branchLine } from '../lib/draw.js';

const checks = [150, 240, 330];
const first = 430;
const second = 660;
const items = { a: 130, b: 180, c: 250 };

const passed = (y, from) => [line(from, y, 704, y, 'done'), release(from + 14, y)];

export default {
  file: 'processes/definition-of-done.svg',
  title: 'Definition of Done: items that meet every criterion join the Increment, and one that misses a criterion goes back to the backlog',
  shows: ['time', 'gate'],
  height: 396,
  body: () => [
    text(20, 24, 'Work crosses the line only when it meets every criterion.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Three criteria stand in for a team\'s own list; dots are criteria met.', { cls: 'note' }),

    timebox(30, 506, 84, 210),
    timebox(526, 690, 214, 80),
    text(40, 100, 'a Sprint', { cls: 'note' }),
    text(534, 230, 'a later Sprint', { cls: 'note' }),

    ['reviewed', 'tested', 'documented'].map((name, i) => text(checks[i], 100, name, { cls: 'note', anchor: 'middle' })),
    gate(first, 80, 214),
    text(first, 72, 'Definition of Done', { anchor: 'middle' }),

    [items.a, items.b].map((y) => [line(30, y, first, y, 'work'), checks.map((x) => commit(x, y)), passed(y, first)]),
    text(700, 112, 'Increment', { cls: 'on-done', anchor: 'end' }),

    line(30, items.c, first, items.c, 'work'),
    commit(checks[0], items.c),
    commit(checks[1], items.c),
    reject(checks[2], items.c, 7),
    text(checks[2], items.c + 27, 'one criterion missed', { cls: 'note', anchor: 'middle' }),

    branchLine(first, items.c, 452, 322, 'wait'),
    heldItems(456, 314, 3),
    text(456, 356, 'back in the Product Backlog', { cls: 'on-wait' }),
    branchLine(492, 312, 530, items.c, 'work'),
    line(530, items.c, second, items.c, 'work'),
    commit(580, items.c),
    gate(second, 214, 80),
    passed(items.c, second + 3),

    timeAxis(20, 704, 370),
  ],
};
