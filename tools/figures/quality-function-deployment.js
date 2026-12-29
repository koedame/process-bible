import { branchLine, commit, event, line, span, text, timeAxis } from '../lib/draw.js';

const points = [
  [70, 96, 'what the customer does and says'],
  [184, 146, 'customer needs'],
  [308, 196, 'design quality targets'],
  [422, 246, 'functions and parts'],
  [532, 296, 'process settings'],
  [640, 346, 'work controls'],
];

const strand = (y, from, name) => [text(20, y + 4, name, { cls: 'note' }), commit(from, y), line(from, y, 690, y, 'work')];

export default {
  file: 'processes/quality-function-deployment.svg',
  title: 'Comprehensive QFD: a customer’s words are carried step by step down to work controls, with the House of Quality as one step and other deployments running alongside',
  shows: ['time', 'abstraction-level', 'branch-merge'],
  height: 540,
  body: () => [
    text(20, 24, 'Height is distance from the customer’s own words: each step down is more concrete.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Real projects choose their own steps, loop back and need not use all of them.', { cls: 'note' }),

    points.slice(1).map(([x, y], i) => branchLine(points[i][0], points[i][1], x, y)),
    points.map(([x, y, name], i) => [i === 0 ? event(x, y) : commit(x, y), i === 5 ? text(700, y - 18, name, { anchor: 'end' }) : text(x + 4, y - 12, name)]),

    span(184, 308, 228),
    text(246, 250, 'House of Quality', { cls: 'strong', anchor: 'middle' }),
    text(246, 267, 'one step of the descent', { cls: 'note', anchor: 'middle' }),

    span(184, 640, 376),
    text(190, 330, 'four-phase model'),
    text(190, 348, 'skips function, cost and', { cls: 'note' }),
    text(190, 366, 'other deployments', { cls: 'note' }),

    [422, 532].map((x, i) => line(x, points[i + 3][1] + 8, x, 478, 'ghost')),

    text(20, 394, 'Alongside, from their own starts (height means nothing).', { cls: 'note' }),
    text(20, 411, 'Dashed lines mark some links:', { cls: 'note' }),
    strand(426, 150, 'technology'),
    strand(452, 236, 'cost'),
    strand(478, 198, 'reliability'),

    timeAxis(20, 704, 514),
  ],
};
