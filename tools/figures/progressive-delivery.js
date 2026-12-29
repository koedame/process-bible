import { gate, line, polygon, returnArc, text, timeAxis } from '../lib/draw.js';

const mid = 180;
const groups = [
  { x: 90, w: 110, h: 30, label: 'internal users' },
  { x: 250, w: 110, h: 80, label: 'one region' },
  { x: 410, w: 110, h: 130, label: 'more regions' },
  { x: 570, w: 110, h: 180, label: 'everyone' },
];

export default {
  file: 'processes/progressive-delivery.svg',
  title: 'Progressive delivery: a change widens from a small audience to everyone through checks',
  shows: ['time', 'gate'],
  height: 394,
  body: () => [
    text(20, 24, 'The audience for a change widens only after a check.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Block height stands for the number of users who get the new version.', { cls: 'note' }),
    groups.map((g) => [
      polygon([[g.x, mid - g.h / 2], [g.x + g.w, mid - g.h / 2], [g.x + g.w, mid + g.h / 2], [g.x, mid + g.h / 2]], 'commit'),
      text(g.x + g.w / 2, 296, g.label, { cls: 'note', anchor: 'middle' }),
    ]),
    [225, 385, 545].map((x) => [line(x - 25, mid, x + 25, mid, 'measure'), gate(x, mid - 24, 48)]),
    text(225, mid - 34, 'check', { cls: 'note', anchor: 'middle' }),
    returnArc(385, 45, 308, -34),
    text(45, 296, 'old version', { cls: 'note', anchor: 'middle' }),
    text(395, 338, 'a poor result returns users to the old version', { cls: 'note' }),
    timeAxis(90, 690, 370),
  ],
};
