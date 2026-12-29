import { event, line, path, release, span, text, timeAxis, timebox } from '../lib/draw.js';

const base = 292;
const unit = 17;
const level = (count) => base - count * unit;
const limit = 4;

const steps = (points, end) =>
  path(points.reduce((d, [x, count], i) => d + (i ? `H${x}V${level(count)}` : `M${x} ${level(count)}`), '') + `H${end}`, 'work');

const sprints = [96, 198, 300, 402];
const onDemand = [520, 566, 646, 684];

export default {
  file: 'processes/scrumban.svg',
  title: 'Scrumban: one team changing from Sprint batches to pull, shown as work in progress, planning and releases over time',
  shows: ['time', 'wip-limit'],
  height: 440,
  body: () => [
    text(20, 24, 'Work in progress is capped first. The Sprint timebox goes later.', { cls: 'strong' }),
    text(20, 44, 'Schematic of one team over many months. Counts and dates are illustrative.', { cls: 'note' }),

    sprints.map((x) => timebox(x + 1, x + 101, 92, 252)),
    text(198, 80, '1. Scrum as it was', { cls: 'strong', anchor: 'middle' }),
    text(402, 80, '2. limits inside Sprints', { cls: 'strong', anchor: 'middle' }),
    text(604, 80, '3. no Sprints', { cls: 'strong', anchor: 'middle' }),

    text(16, 124, 'planning', { cls: 'note' }),
    [...sprints, ...onDemand].map((x) => event(x + 4, 120)),
    text(604, 144, 'when the queue runs low', { cls: 'note', anchor: 'middle' }),

    text(16, 194, 'items in', { cls: 'note' }),
    text(16, 211, 'progress', { cls: 'note' }),
    line(96, base, 704, base, 'axis'),
    steps([[96, 7], [130, 6], [160, 4], [182, 3], [198, 7], [232, 5], [264, 4], [286, 2]], 300),
    steps([[300, 4], [336, 3], [354, 4], [388, 3], [420, 4], [452, 3], [472, 4], [504, 3], [530, 4], [574, 3], [592, 4], [640, 3], [662, 4]], 704),
    line(300, level(limit) - 6, 704, level(limit) - 6, 'wait optional'),
    text(604, level(limit) - 14, 'team limit', { cls: 'on-wait', anchor: 'middle' }),

    text(16, 326, 'releases', { cls: 'note' }),
    [196, 298, 400, 502, 546, 618, 694].map((x) => release(x - 6, 336, 26)),

    span(96, 198, 362),
    text(208, 366, 'one Sprint', { cls: 'note' }),
    text(604, 366, 'planning and release apart', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 392),
  ],
};
