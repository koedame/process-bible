import { branchLine, gate, line, reject, release, returnArc, span, text, timeAxis } from '../lib/draw.js';

const lane = 180;
const decisions = [
  [150, 'go on?'],
  [320, 'assessment'],
  [440, 'assessment'],
  [570, 'assessment'],
];

export default {
  file: 'processes/gov-uk-agile-delivery-phases.svg',
  title: 'GOV.UK phases: alpha tries several ideas and drops many, then one service opens to invited users and later to anyone',
  shows: ['time', 'gate', 'divergence-convergence'],
  height: 390,
  body: () => [
    text(20, 24, 'Ideas widen in alpha. Then one service reaches more people.', { cls: 'strong' }),
    text(20, 44, 'Schematic: widths are not durations. A solid bar is a decision or, for some services, an assessment.', { cls: 'note' }),

    text(85, 78, 'discovery', { anchor: 'middle' }),
    text(235, 78, 'alpha', { anchor: 'middle' }),
    text(380, 78, 'private beta', { anchor: 'middle' }),
    text(505, 78, 'public beta', { anchor: 'middle' }),
    text(625, 78, 'live', { anchor: 'middle' }),

    line(30, lane, 150, lane, 'work'),
    text(36, lane - 12, 'one problem', { cls: 'note' }),

    branchLine(156, lane, 200, 124, 'ghost'),
    line(200, 124, 254, 124, 'ghost'),
    reject(260, 124),
    branchLine(156, lane, 200, 152, 'ghost'),
    line(200, 152, 278, 152, 'ghost'),
    reject(284, 152),
    text(200, 115, 'ideas tried', { cls: 'note' }),
    text(320, 98, 'go on?', { cls: 'note', anchor: 'middle' }),
    line(150, lane, 320, lane, 'work'),

    line(320, lane, 440, lane, 'work'),
    line(440, lane, 660, lane, 'done'),
    release(452, lane, 24),
    returnArc(650, 590, lane - 6, 26),
    text(622, 136, 'improve', { cls: 'note', anchor: 'middle' }),
    text(668, lane + 4, 'retire', { cls: 'note' }),

    returnArc(314, 160, lane + 8, -30, { optional: true }),
    text(237, 236, 'or repeat alpha', { cls: 'note', anchor: 'middle' }),

    decisions.map(([x, label]) => [gate(x, lane - 18, 36), text(x, 114, label, { cls: 'note', anchor: 'middle' })]),

    text(30, 284, 'who can use it', {}),
    text(235, 312, 'not open to the public', { cls: 'note', anchor: 'middle' }),
    span(324, 436, 290),
    text(380, 312, 'invited users', { cls: 'note', anchor: 'middle' }),
    span(444, 660, 290),
    text(552, 312, 'anyone who needs it', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 350),
  ],
};
