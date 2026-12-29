import { line, branchLine, reject, span, text, timeAxis } from '../lib/draw.js';

const label = (x, y, content, cls = '') => text(x, y, content, { cls, anchor: 'middle' });

export default {
  file: 'processes/chaos-engineering.svg',
  title: 'Live traffic split into a control group and an experiment group, a failure injected into the second, and one health measure compared between them',
  shows: ['time', 'divergence-convergence'],
  height: 434,
  body: () => [
    text(20, 24, 'Break one small share of traffic and compare it with a share left alone.', { cls: 'strong' }),
    text(20, 42, 'Schematic, not to scale. The curves illustrate one outcome, not measured data.', { cls: 'note' }),

    text(20, 116, 'Most users'),
    line(128, 112, 696, 112, 'work'),

    branchLine(150, 112, 230, 178),
    line(230, 178, 640, 178, 'work'),
    text(240, 168, 'control group: nothing injected', { cls: 'note' }),

    branchLine(150, 112, 230, 236),
    line(230, 236, 640, 236, 'work'),
    reject(300, 236, 8),
    text(316, 226, 'failure injected', { cls: 'note' }),

    text(20, 292, 'Health measure', { cls: 'strong' }),
    line(230, 320, 640, 320, 'done'),
    text(644, 324, 'control', { cls: 'note' }),
    line(230, 328, 300, 328, 'done'),
    line(300, 328, 370, 362, 'wait'),
    line(370, 362, 640, 362, 'wait'),
    text(644, 366, 'experiment', { cls: 'note' }),
    span(300, 640, 380),
    label(470, 396, 'a gap disproves the hypothesis: a weakness to fix', 'note'),

    timeAxis(230, 696, 410, 'time'),
  ],
};
