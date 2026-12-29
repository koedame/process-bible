import { delayArc, event, gate, line, text, timeAxis, timebox } from '../lib/draw.js';

const y = 204;
const phases = [
  ['Inception', 24, 150, [[34, 140]]],
  ['Elaboration', 150, 320, [[160, 232], [238, 310]]],
  ['Construction', 320, 540, [[330, 396], [402, 468], [474, 532]]],
  ['Transition', 540, 690, [[550, 612], [618, 680]]],
];

const iteration = ([from, to]) => [delayArc(from, to, y - 8, 34), line(from, y, to, y, 'work'), event(to, y)];
const milestone = (x, first, second, anchor = 'middle') => [
  gate(x, 150, 76),
  text(x, 244, first, { anchor }),
  text(x, 261, second, { anchor }),
];

export default {
  file: 'processes/rational-unified-process.svg',
  title: 'RUP: four phases on a time axis, each made of iterations and closed by a milestone',
  shows: ['time', 'gate', 'feedback-delay'],
  height: 336,
  body: () => [
    text(20, 24, 'Each iteration ends in an executable. Each phase ends at a milestone.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Phase lengths and the number of iterations are not fixed.', { cls: 'note' }),
    phases.map(([name, from, to, iterations]) => [
      timebox(from + 2, to - 2, 80, 146),
      text((from + to) / 2, 102, name, { cls: 'strong', anchor: 'middle' }),
      iterations.map(iteration),
    ]),
    text(360, 68, 'arc: one iteration, from its plan to a release, internal or external', { cls: 'on-loop', anchor: 'middle' }),
    milestone(150, 'Lifecycle', 'Objectives'),
    milestone(320, 'Lifecycle', 'Architecture'),
    milestone(540, 'Initial Operational', 'Capability'),
    milestone(690, 'Product', 'Release', 'end'),
    text(150, 282, 'may cancel or rethink', { cls: 'note', anchor: 'middle' }),
    text(320, 282, 'may abort or rethink', { cls: 'note', anchor: 'middle' }),
    text(540, 282, 'may delay transition one release', { cls: 'note', anchor: 'middle' }),
    timeAxis(20, 704, 310),
  ],
};
