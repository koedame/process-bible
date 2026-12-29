import { commit, gate, line, span, text, timeAxis } from '../lib/draw.js';

const starts = [60, 130, 270, 420, 530];
const controlEnd = 690;
const names = ['Define', 'Measure', 'Analyze', 'Improve', 'Control'];
const mean = 170;
const improved = 215;
const before = [-34, 26, -12, 38, -28, 8, -40, 30, -6, 22, -32, 14, 34, -20, 4, -36, 28];
const trial = [-10, 14, -8, 6];
const after = [-7, 5];
const checks = [574, 618, 662];

const dots = (from, step, values, base) => values.map((v, i) => commit(from + i * step, base + v));

export default {
  file: 'processes/dmaic.svg',
  title: 'DMAIC: the process is measured and causes are confirmed before it is changed, and performance is still checked after the change is written into procedures',
  shows: ['time', 'gate'],
  height: 400,
  body: () => [
    text(20, 24, 'Variation stays until causes are confirmed; then the gain has to be held.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Dots are invented defect measurements; lower and closer together is better.', { cls: 'note' }),

    starts.map((x, i) => text(x + 6, 84, names[i], { cls: 'strong' })),
    starts.slice(1).map((x) => line(x, 92, x, 262, 'axis')),
    gate(starts[3], 108, 136),
    text(66, 180, 'problem', { cls: 'note' }),
    text(66, 197, 'stated', { cls: 'note' }),
    text(starts[4] + 6, 128, 'in procedures', { cls: 'note' }),
    text(starts[3], 280, 'cause confirmed', { cls: 'note', anchor: 'middle' }),

    dots(138, 16, before.slice(0, 8), mean),
    dots(278, 16, before.slice(8), mean),
    dots(434, 26, trial, improved),
    checks.map((x, i) => commit(x, improved + after[i % 2])),
    line(starts[4], improved - 18, controlEnd, improved - 18, 'ghost'),
    line(starts[4], improved + 18, controlEnd, improved + 18, 'ghost'),
    text(676, improved - 26, 'periodic checks', { cls: 'note', anchor: 'end' }),

    span(starts[0], controlEnd, 308),
    text(375, 330, 'the phases: several months to a year or more', { cls: 'note', anchor: 'middle' }),
    span(starts[0], starts[0] + 14, 348),
    text(starts[0] + 24, 353, 'a lean kaizen event, about a week, for comparison', { cls: 'note' }),
    timeAxis(20, 704, 378),
  ],
};
