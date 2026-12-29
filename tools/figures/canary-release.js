import { gate, line, polygon, returnArc, text, timeAxis } from '../lib/draw.js';

const base = 270;
const top = 100;
const steps = [
  { x: 110, share: 0.08, label: 'a few' },
  { x: 260, share: 0.3, label: 'more' },
  { x: 410, share: 0.6, label: 'most' },
  { x: 560, share: 1, label: 'all' },
];
const width = 110;
const height = (share) => Math.max(14, (base - top) * share);

export default {
  file: 'processes/canary-release.svg',
  title: 'Canary release: the share on the new version grows in checked steps and can return to zero',
  shows: ['time', 'gate'],
  height: 380,
  body: () => [
    text(20, 24, 'The new version earns more traffic one checked step at a time.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Bar height is the share of traffic on the new version.', { cls: 'note' }),
    line(100, top, 690, top, 'ghost'),
    text(20, top + 4, 'all traffic', { cls: 'note' }),
    text(20, base + 4, 'none', { cls: 'note' }),
    line(100, base, 690, base, 'axis'),
    steps.map((s) => [
      polygon([[s.x, base], [s.x, base - height(s.share)], [s.x + width, base - height(s.share)], [s.x + width, base]], 'commit'),
      text(s.x + width / 2, base + 20, s.label, { cls: 'note', anchor: 'middle' }),
    ]),
    [240, 390, 540].map((x) => gate(x, base - 56, 56)),
    text(240, base - 66, 'compare', { cls: 'note', anchor: 'middle' }),
    returnArc(390, 45, base + 28, -34, { endY: base + 12 }),
    text(400, base + 56, 'a failed check sends all traffic back', { cls: 'note' }),
    timeAxis(100, 690, 352),
  ],
};
