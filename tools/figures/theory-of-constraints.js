import { arrowHead, heldItems, line, polygon, returnArc, text, timeAxis } from '../lib/draw.js';

const flowY = 130;
const stations = [60, 230, 400, 570];
const half = [30, 26, 9, 24];
const stationWidth = 100;
const names = ['Station 1', 'Station 2', 'Station 3', 'Station 4'];

const station = (x, i) => polygon([[x, flowY - half[i]], [x + stationWidth, flowY - half[i]], [x + stationWidth, flowY + half[i]], [x, flowY + half[i]]], i === 2 ? 'urgent-fill' : 'card');

const stepY = 268;
const steps = [
  [90, 'Identify', 'the constraint'],
  [230, 'Exploit', 'get the most'],
  [370, 'Subordinate', 'the rest follows'],
  [510, 'Elevate', 'add capacity'],
  [640, 'Repeat', 'from step one'],
];

export default {
  file: 'processes/theory-of-constraints.svg',
  title: 'Theory of Constraints: work queues before the narrowest station, and five steps that loop back to finding the next constraint',
  shows: ['time', 'wip-limit'],
  height: 372,
  body: () => [
    text(20, 24, 'The narrowest station sets the pace, and items wait in front of it.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The height of a station stands for its capacity.', { cls: 'note' }),

    stations.map((x, i) => [station(x, i), text(x + stationWidth / 2, flowY + 52, names[i], { cls: 'note', anchor: 'middle' })]),
    [0, 1, 2].map((i) => [line(stations[i] + stationWidth + 4, flowY, stations[i + 1] - 4, flowY, 'measure'), arrowHead(stations[i + 1] - 4, flowY, 0, 'ink-fill')]),
    heldItems(348, 100, 4, { width: 22, height: 16 }),
    text(450, 82, 'constraint', { cls: 'note', anchor: 'middle' }),

    returnArc(640, 90, stepY - 18, 46),
    line(90, stepY, 624, stepY, 'work'),
    arrowHead(631, stepY, 0, 'ink-fill'),
    steps.map(([x, name, more]) => [
      polygon([[x, stepY - 7], [x + 7, stepY], [x, stepY + 7], [x - 7, stepY]], 'ink-fill'),
      text(x, stepY + 30, name, { cls: 'strong', anchor: 'middle' }),
      text(x, stepY + 48, more, { cls: 'note', anchor: 'middle' }),
    ]),

    timeAxis(20, 704, 342),
  ],
};
