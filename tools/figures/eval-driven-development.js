import { commit, gate, handoff, line, reject, text, timeAxis } from '../lib/draw.js';

const change = 260;
const evals = 150;

const run = (x, label, sub) => [
  gate(x, evals - 20, 40),
  text(x, 92, label, { anchor: 'middle' }),
  text(x, 110, sub, { cls: 'note', anchor: 'middle' }),
];

export default {
  file: 'processes/eval-driven-development.svg',
  title: 'Eval-driven development: run the eval as a baseline, change the system, run it again, and go back when an old case breaks even if the average rises',
  shows: ['time', 'gate'],
  height: 370,
  body: () => [
    text(20, 24, 'The eval comes before the change, and each run is compared case by case.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Lengths are not measured. A thick bar is one run of the eval.', { cls: 'note' }),

    text(20, evals + 5, 'eval runs', { cls: 'strong' }),
    text(20, change + 5, 'system', { cls: 'strong' }),
    line(110, evals, 700, evals, 'ghost'),
    line(110, change, 700, change, 'ghost'),

    run(160, 'baseline', 'new cases fail'),
    handoff(166, evals + 24, 226, change - 8),
    commit(236, change),
    text(236, change + 26, 'change', { anchor: 'middle' }),
    handoff(246, change - 8, 340, evals + 24),

    run(350, 'run again', 'average up, one old case fails'),
    reject(378, evals),
    handoff(358, evals + 24, 434, change - 8),
    commit(444, change),
    text(444, change + 26, 'narrow the change', { anchor: 'middle' }),
    handoff(454, change - 8, 556, evals + 24),

    run(566, 'run again', 'all cases pass'),
    commit(596, evals),

    timeAxis(20, 704, 340, 'time'),
  ],
};
