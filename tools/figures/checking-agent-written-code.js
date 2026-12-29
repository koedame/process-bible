import { delayArc, gate, line, polygon, text, timeAxis, timebox } from '../lib/draw.js';

const spec = 140;
const tdd = 262;
const review = 362;
const tasks = [320, 448, 576];
const width = 100;

const fails = (x, y) => polygon([[x, y - 7], [x + 7, y], [x, y + 7], [x - 7, y]], 'urgent-fill');
const passes = (x, y) => polygon([[x - 6, y - 6], [x + 6, y - 6], [x + 6, y + 6], [x - 6, y + 6]], 'done-fill');
const name = (y, first, second) => [text(16, y - 2, first, { cls: 'strong' }), second ? text(16, y + 16, second, { cls: 'strong' }) : []];

export default {
  file: 'combine/checking-agent-written-code.svg',
  title: 'Spec-driven development, TDD and code review on one feature: what each checks, and where two of them check at once',
  shows: ['time', 'gate', 'feedback-delay'],
  height: 476,
  body: () => [
    text(20, 24, 'Each looks at something else, until a change is finished. Then two look at once.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One feature, three tasks as an example. Diamond: test fails. Square: passes.', { cls: 'note' }),

    tasks.map((x, i) => [
      timebox(x + width - 14, x + width + 14, 100, 296),
      text(x + width / 2, 90, `task ${i + 1}`, { cls: 'note', anchor: 'middle' }),
    ]),

    name(spec, 'Spec-driven', 'development'),
    line(150, spec, 690, spec, 'ghost'),
    [[170, 'spec'], [222, 'plan'], [274, 'tasks']].map(([x, label]) => [gate(x, spec - 17, 34), text(x, spec + 36, label, { cls: 'note', anchor: 'middle' })]),
    tasks.map((x) => [gate(x + width, spec - 17, 34), text(x + width, spec + 36, 'change', { cls: 'note', anchor: 'middle' })]),

    name(tdd, 'TDD'),
    line(150, tdd, 690, tdd, 'ghost'),
    tasks.map((x) => [
      line(x, tdd, x + width - 8, tdd, 'work'),
      [x + 8, x + 52].map((from) => [delayArc(from, from + 30, tdd - 10, 26), fails(from, tdd), passes(from + 30, tdd)]),
    ]),

    name(review, 'Code review'),
    line(150, review, 690, review, 'ghost'),
    tasks.map((x) => [gate(x + width, review - 17, 34), text(x + width, review + 36, 'diff', { cls: 'note', anchor: 'middle' })]),

    text(20, 418, 'Bar: a person reads. Shaded column: two reviews of one change. Make them one.', { cls: 'note' }),
    timeAxis(150, 704, 448, 'one feature'),
  ],
};
