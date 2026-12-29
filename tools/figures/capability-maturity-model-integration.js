import { gate, line, text, timeAxis } from '../lib/draw.js';

const levels = [
  [0, ['Incomplete']],
  [1, ['Initial']],
  [2, ['Managed']],
  [3, ['Defined']],
  [4, ['Quantitatively', 'Managed']],
  [5, ['Optimizing']],
];
const x = (i) => 30 + i * 112;
const y = (i) => 310 - i * 40;

export default {
  file: 'processes/capability-maturity-model-integration.svg',
  title: 'CMMI maturity levels climbed one at a time, with an appraisal at each step',
  shows: ['time', 'gate'],
  height: 400,
  body: () => [
    text(20, 24, 'Maturity is rated in steps, and each step builds on the one before.', { cls: 'strong' }),
    text(20, 44, 'Schematic. A bar is an appraisal. The width of a step says nothing about duration.', { cls: 'note' }),

    levels.map(([n, name], i) => [
      line(x(i), y(i), x(i) + 104, y(i), 'work'),
      text(x(i) + 8, y(i) - 8 - 16 * name.length, `level ${n}`, { cls: 'strong' }),
      name.map((part, row) => text(x(i) + 8, y(i) - 8 - 16 * (name.length - 1 - row), part, { cls: 'note' })),
    ]),
    levels.slice(1).map((_, i) => gate(x(i + 1) - 4, y(i + 1) - 6, 52)),

    text(30, 346, 'ad hoc work', { cls: 'note' }),
    text(690, 346, 'continuous improvement', { cls: 'note', anchor: 'end' }),

    timeAxis(20, 704, 362),
  ],
};
