import { commit, line, polygon, release, text, timeAxis, timebox } from '../lib/draw.js';

const start = 180;
const end = 660;
const builds = [272, 402, 532];
const width = 122;

const boxes = (y, labels) =>
  builds.map((from, i) => [
    timebox(from, from + width, y - 26, 40),
    text(from + width / 2, y - 1, labels[i], { anchor: 'middle' }),
  ]);

const maybe = (x, y) => [line(x, y, x, y - 30, 'ghost'), polygon([[x, y - 30], [x + 14, y - 25], [x, y - 20]], 'ghost')];

const lane = (y, name, note) => [
  text(20, y - 4, name, { cls: 'strong' }),
  text(20, y + 14, note, { cls: 'note' }),
  line(start, y + 24, end, y + 24, 'work'),
  commit(start, y + 24),
];

export default {
  file: 'processes/mil-std-498-software-development-and-documentation.svg',
  title: 'Three program strategies in MIL-STD-498, appendix G: grand design, incremental and evolutionary, on one time axis',
  shows: ['time'],
  height: 368,
  body: () => [
    text(20, 24, 'The strategy decides how much is defined first and when software reaches the field.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Three builds are an example. The acquirer selects the strategy; developers may propose one.', { cls: 'note' }),

    lane(94, 'Grand design', 'once through'),
    timebox(start, end, 68, 40),
    text((start + end) / 2, 93, 'define all, design, build, test', { anchor: 'middle' }),
    release(end, 118, 30),

    lane(174, 'Incremental', 'all defined first'),
    timebox(start, 264, 148, 40),
    text(222, 173, 'define all', { anchor: 'middle' }),
    boxes(174, ['build 1', 'build 2', 'build 3']),
    builds.slice(0, 2).map((from) => maybe(from + width, 198)),
    release(end, 198, 30),

    lane(254, 'Evolutionary', 'defined in part first'),
    timebox(start, 264, 228, 40),
    text(222, 253, 'define part', { anchor: 'middle' }),
    boxes(254, ['build 1', 'refine, build 2', 'refine, build 3']),
    builds.slice(0, 2).map((from) => release(from + width, 278, 30)),
    release(end, 278, 30),

    text(start, 312, 'flag: software reaches the field. Dashed: an interim release that may happen.', { cls: 'note' }),

    timeAxis(20, 704, 344),
  ],
};
