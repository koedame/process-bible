import { branchLine, event, line, path, span, text, timeAxis } from '../lib/draw.js';

const base = 160;
const [a, m, b] = [80, 240, 640];
const expected = (a + 4 * m + b) / 6;

const upper = 244;
const lower = 304;
const meet = 500;
const middle = 274;

export default {
  file: 'processes/pert.svg',
  title: 'PERT: three time estimates give an expected time, and an event waits for the later of two paths',
  shows: ['time', 'divergence-convergence'],
  height: 390,
  body: () => [
    text(20, 24, 'Activity times are uncertain, and an event waits for the slowest path into it.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The curve shows one activity time; its shape is invented.', { cls: 'note' }),

    path(`M${a} ${base}C140 ${base} 180 80 ${m} 80C320 80 420 ${base} ${b} ${base}`, 'work'),
    line(a, base, b, base, 'measure'),
    [a, m, b, expected].map((x) => line(x, base, x, base + 8, 'measure')),
    text(a, base + 24, 'a: optimistic', { cls: 'note', anchor: 'middle' }),
    text(m - 14, base + 24, 'm: likely', { cls: 'note', anchor: 'middle' }),
    text(expected + 46, base + 24, 'expected', { cls: 'note', anchor: 'middle' }),
    text(b, base + 24, 'b: pessimistic', { cls: 'note', anchor: 'middle' }),

    branchLine(60, middle, 130, upper),
    line(130, upper, 340, upper, 'work'),
    line(340, upper, 420, upper, 'ghost'),
    branchLine(420, upper, meet, middle, 'ghost'),
    branchLine(60, middle, 130, lower),
    line(130, lower, 420, lower, 'work'),
    branchLine(420, lower, meet, middle),
    [60, meet].map((x) => event(x, middle)),
    text(250, upper - 8, 'path A', { cls: 'note', anchor: 'middle' }),
    text(250, lower + 20, 'path B', { cls: 'note', anchor: 'middle' }),
    text(meet + 14, middle + 5, 'event: set by path B', { cls: 'note' }),
    span(340, 420, upper - 20),
    text(380, upper - 30, 'slack', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 358),
  ],
};
