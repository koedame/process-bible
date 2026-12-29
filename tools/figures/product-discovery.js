import { delayArc, event, line, reject, release, text, timeAxis } from '../lib/draw.js';

const without = 170;
const withDiscovery = 344;
const builds = [[40, 250], [250, 460], [460, 670]];
const loops = [40, 70, 100, 130, 160, 190, 220];

export default {
  file: 'processes/product-discovery.svg',
  title: 'Product discovery: judging an idea with short prototype loops before building it, against judging it at release',
  shows: ['time', 'feedback-delay'],
  height: 440,
  body: () => [
    text(20, 24, 'The width of an arc is how long work runs before anyone can judge it.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The number of loops and builds is not a target.', { cls: 'note' }),

    text(20, 76, 'Build first: each release is the test of the idea', { cls: 'strong' }),
    builds.map(([from, to]) => delayArc(from, to, without, 62)),
    line(40, without, 670, without, 'work'),
    event(40, without),
    builds.map(([, to], i) => [release(to, without + 36, 36), text(to - 8, without + 30, `release ${i + 1}`, { cls: 'note', anchor: 'end' })]),

    text(20, 248, 'Discover first: prototypes test value, usability, feasibility, viability', { cls: 'strong' }),
    loops.map((from) => delayArc(from, from + 30, withDiscovery, 24)),
    [loops[1], loops[3], loops[4]].map((from) => reject(from + 30, withDiscovery + 14)),
    line(250, withDiscovery, 460, withDiscovery, 'work'),
    delayArc(250, 460, withDiscovery, 62),
    event(40, withDiscovery),
    event(250, withDiscovery),
    release(460, withDiscovery + 36, 36),
    text(452, withDiscovery + 30, 'release', { cls: 'note', anchor: 'end' }),
    text(40, withDiscovery + 38, 'a cross: dropped or changed', { cls: 'note' }),
    text(355, withDiscovery - 14, 'one build of the survivor', { anchor: 'middle' }),

    timeAxis(20, 704, 414),
  ],
};
