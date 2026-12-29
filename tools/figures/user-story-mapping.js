import { event, heldItems, line, path, release, span, text, timeAxis } from '../lib/draw.js';

const columns = [66, 156, 246, 336, 426, 516, 606];
const backbone = 130;
const activities = [
  ['Find a class', 36, 186],
  ['Book a place', 216, 456],
  ['Attend', 486, 636],
];
const rows = [176, 214, 268, 306, 358];
const stories = [
  [0, 2, 3],
  [0, 3],
  [0, 1, 2, 4],
  [0, 4],
  [0, 2, 3],
  [0, 1],
  [0, 3, 4],
];
const width = 34;
const height = 22;
const slices = [
  [244, 'release 1'],
  [334, 'release 2'],
  [390, 'later'],
];

export default {
  file: 'processes/user-story-mapping.svg',
  title: 'User story map: user tasks in story order along a backbone, stories hanging below by priority, cut across into releases',
  shows: ['time', 'abstraction-level'],
  height: 450,
  body: () => [
    text(20, 24, 'Read across for the user’s story, down for detail. Each release cuts across it.', { cls: 'strong' }),
    text(20, 42, 'Schematic. An invented class-booking product.', { cls: 'note' }),

    activities.map(([name, from, to]) => [span(from, to, 86), text((from + to) / 2, 74, name, { cls: 'strong', anchor: 'middle' })]),
    text(20, 112, 'activities and tasks: the backbone', { cls: 'note' }),
    line(36, backbone, 646, backbone, 'work'),

    columns.map((x, i) => {
      const last = rows[stories[i].at(-1)];
      return [
        line(x, backbone, x, last - height / 2, 'axis'),
        event(x, backbone),
        stories[i].map((row) => heldItems(x - width / 2, rows[row] - height / 2, 1, { width, height })),
      ];
    }),

    path(`M${columns[0] + width / 2} ${rows[0]}H${columns.at(-1) - width / 2}`, 'done'),
    text(646, 112, 'green: thinnest path from end to end', { cls: 'on-done', anchor: 'end' }),

    slices.slice(0, 2).map(([y]) => line(20, y, 640, y, 'measure')),
    slices.slice(0, 2).map(([y]) => release(652, y, 30)),
    text(712, slices[0][0] - 40, 'release 1', { anchor: 'end' }),
    text(712, slices[1][0] - 40, 'release 2', { anchor: 'end' }),
    text(712, rows[4] + 5, 'later', { cls: 'note', anchor: 'end' }),

    text(20, 394, 'lower in a column: less necessary', { cls: 'note' }),
    timeAxis(20, 704, 416, 'order in which the story is told'),
  ],
};
