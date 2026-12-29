import { arrowHead, delayArc, event, line, path, reject, release, text, timeAxis } from '../lib/draw.js';

const top = 174;
const bottom = 326;
const bends = 218;
const cycles = [[40, 230], [230, 420], [420, 610]];
const releases = [420, 610];

const loop = (from, to) => delayArc(from, to, top, Math.min(50, 14 + (to - from) * 0.36));
const dropped = ([from, to]) => [loop(from, to), reject(to, top + 13)];
const tested = ([from, to, cycleStart]) => [
  loop(from, to),
  path(`M${to} ${top + 7}V${bends}H${cycleStart}V${bottom - 11}`, 'loop'),
  arrowHead(cycleStart, bottom - 5, Math.PI / 2, 'loop-head'),
  event(to, top),
];
const learned = (releasedAt) => [
  path(`M${releasedAt + 40} ${bottom}V${top + 9}`, 'loop'),
  arrowHead(releasedAt + 40, top + 3, -Math.PI / 2, 'loop-head'),
];

export default {
  file: 'processes/dual-track-agile.svg',
  title: 'Dual-track agile: uneven discovery loops feed later delivery cycles, and releases feed later discovery',
  shows: ['time', 'feedback-delay'],
  height: 470,
  body: () => [
    text(20, 24, 'Two rhythms side by side: short, uneven loops above and regular cycles below.', { cls: 'strong' }),
    text(20, 42, 'Schematic. One team does both kinds of work. Lengths and counts are not targets.', { cls: 'note' }),

    text(20, 80, 'Discovery: each arc is one learning loop, ending in a decision', { cls: 'strong' }),
    text(20, 98, 'a cross is an idea dropped or changed', { cls: 'note' }),

    [[40, 92], [205, 254], [270, 310], [396, 436], [460, 492], [650, 696]].map(dropped),
    [[104, 190, 230], [320, 390, 420], [504, 584, 610]].map(tested),

    line(40, bottom, 696, bottom, 'work'),
    cycles.map(([from, to]) => delayArc(from, to, bottom, -48)),
    cycles.map(([, to]) => event(to, bottom)),
    releases.map((at) => release(at + 12, bottom, 26)),
    event(40, bottom),
    releases.map(learned),

    text(222, 244, 'a tested idea', { cls: 'on-loop', anchor: 'end' }),
    text(222, 261, 'is built later', { cls: 'on-loop', anchor: 'end' }),
    text(468, 262, 'what shipped', { cls: 'on-loop' }),
    text(468, 279, 'raises questions', { cls: 'on-loop' }),

    text(20, 412, 'Delivery: each arc is one cycle; a flag is a release, which not every cycle has', { cls: 'strong' }),
    timeAxis(20, 704, 444),
  ],
};
