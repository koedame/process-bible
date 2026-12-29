import { gate, reject, text, timeAxis, timebox } from '../lib/draw.js';

const base = 300;
const stages = [
  ['Concept', 30],
  ['Business case', 55],
  ['Development', 100],
  ['Testing', 140],
  ['Launch', 180],
];
const first = 120;
const step = 114;
const gates = stages.map((_, i) => first + step * i);

export default {
  file: 'processes/stage-gate.svg',
  title: 'Stage-Gate®: stages grow costlier over time, and a gate before each one stops some work',
  shows: ['time', 'gate', 'divergence-convergence'],
  height: 450,
  body: () => [
    text(20, 24, 'Each gate decides whether to pay for a larger stage.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Block height stands for money at stake. A cross is work stopped at a gate.', { cls: 'note' }),

    stages.map(([name, h], i) => [
      timebox(gates[i] + 6, gates[i] + step - 6, base - h, h),
      text(gates[i] + step / 2, base + 22, name, { cls: 'note', anchor: 'middle' }),
    ]),
    gates.map((x, i) => [gate(x, base - stages[i][1] - 8, stages[i][1] + 8), text(x, base - stages[i][1] - 18, `gate ${i + 1}`, { cls: 'note', anchor: 'middle' })]),

    [4, 3, 2, 1].map((count, g) => Array.from({ length: count }, (_, i) => reject(gates[g], base + 12 + i * 12))),

    text(20, 200, 'many ideas,', {}),
    text(20, 218, 'little money', {}),
    text(20, 386, 'Stopped at gates: ideas first, projects later.', { cls: 'on-urgent' }),

    timeAxis(20, 704, 408),
  ],
};
