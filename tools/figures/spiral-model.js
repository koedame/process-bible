import { carry, delayArc, event, gate, heldItems, line, branchLine, reject, returnArc, text, timeAxis, timebox } from '../lib/draw.js';

const y = 270;
const rounds = [
  { x1: 20, x2: 232, name: 'Round 1', risk: 'wrong approach', open: 3, work: 'compare options' },
  { x1: 240, x2: 472, name: 'Round 2', risk: 'users reject screens', open: 2, work: 'prototype' },
  { x1: 480, x2: 704, name: 'Round 3', risk: 'cost and schedule', open: 1, work: 'waterfall steps' },
];
const gates = [220, 460, 692];
const plans = [40, 262, 502];
const steps = [553, 602, 646];

export default {
  file: 'processes/spiral-model.svg',
  title: 'Spiral model: three example rounds on one time axis, the second and third shaped by the risk still open at the review before',
  shows: ['time', 'gate'],
  height: 466,
  body: () => [
    text(20, 24, 'The risk still open after one round decides what the next round does.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One example path, not a fixed order. Widths are not measured.', { cls: 'note' }),

    rounds.map(({ x1, x2, name, risk, open, work }) => [
      timebox(x1, x2, 60, 358),
      text(x1 + 10, 80, name, { cls: 'strong' }),
      text(x1 + 10, 101, `top risk: ${risk}`, { cls: 'on-wait' }),
      heldItems(x1 + 10, 134, open),
      text(x1 + 56, 147, open === 1 ? 'open risk' : 'open risks', { cls: 'note' }),
      text((x1 + x2) / 2, 214, work, { cls: 'on-work strong', anchor: 'middle' }),
    ]),

    carry([gates[0]], plans[1], y, 95),
    carry([gates[1]], plans[2], y, 95),
    text(236, 167, 'picks the next steps', { cls: 'on-loop', anchor: 'middle' }),
    text(476, 167, 'picks the next steps', { cls: 'on-loop', anchor: 'middle' }),

    line(plans[0], y, gates[0], y, 'work'),
    branchLine(plans[0], y, 112, 236, 'ghost'),
    reject(116, 236),
    text(126, 240, 'dropped', { cls: 'note' }),
    branchLine(plans[0], y, 112, 304, 'ghost'),
    reject(116, 304),
    text(126, 308, 'dropped', { cls: 'note' }),

    line(plans[1], y, gates[1], y, 'work'),
    delayArc(plans[1], 361, y - 8, 24),
    delayArc(361, gates[1] - 6, y - 8, 24),
    text(361, 296, 'build, then users try it', { cls: 'note', anchor: 'middle' }),

    line(plans[2], y, gates[2], y, 'work'),
    steps.map((x) => event(x, y)),
    ['specify', 'design', 'code', 'test'].map((name, i) => text([529, 579, 624, 669][i], 251, name, { cls: 'note', anchor: 'middle' })),

    plans.map((x) => event(x, y)),
    plans.map((x) => text(x - 8, 296, 'plan', { cls: 'note' })),
    gates.map((x) => gate(x, y - 22, 44)),
    text(gates[0] + 6, 312, 'review', { cls: 'note', anchor: 'end' }),
    text(gates[1] + 6, 312, 'review', { cls: 'note', anchor: 'end' }),
    text(gates[2] + 6, 312, 'review', { cls: 'note', anchor: 'end' }),

    [gates[0], gates[1]].map((x) => [line(x, 320, x, 352, 'ghost'), reject(x, 357)]),
    text(gates[0] - 10, 361, 'or stop here', { cls: 'note', anchor: 'end' }),
    text(gates[1] - 10, 361, 'or stop', { cls: 'note', anchor: 'end' }),

    returnArc(steps[1], plans[1] + 60, 326, -50, { optional: true }),
    text(440, 405, 'go back if a new risk appears', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(20, 704, 438),
  ],
};
