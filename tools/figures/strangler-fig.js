import { handoff, line, path, polygon, release, text, timeAxis } from '../lib/draw.js';

const top = 116;
const bottom = 236;
const left = 130;
const end = 700;
const rewrite = 326;
const steps = [[250, 212], [350, 182], [450, 152], [550, top]];
const deleted = steps.at(-1)[0];

const boundary = steps.reduce((points, [x, y]) => [...points, [x, points.at(-1)[1]], [x, y]], [[left, bottom]]);

export default {
  file: 'processes/strangler-fig.svg',
  title: 'Strangler fig: the new system takes over part by part while a rewrite waits for one switch',
  shows: ['time'],
  height: 402,
  body: () => [
    text(20, 24, 'Each part goes live as it moves. The old system thins out.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Height: which system serves the functions.', { cls: 'note' }),

    line(left, 80, end, 80, 'measure'),
    text(left, 72, 'router: sends each request to old or new'),
    handoff(500, 80, 500, 134),
    handoff(524, 80, 524, 212),

    polygon([...boundary, [deleted, top], [left, top]], 'period'),
    polygon([...boundary, [end, top], [end, bottom]], 'envelope'),
    path(`M${boundary.map(([x, y]) => `${x} ${y}`).join('L')}H${end}`, 'work'),
    text(20, top + 16, 'old system'),
    text(20, bottom - 4, 'new system'),
    steps.map(([x]) => [line(x, bottom, x, bottom + 26, 'axis'), release(x, bottom + 36)]),
    text(left, bottom + 30, 'goes live:', { cls: 'on-done' }),
    text(deleted + 14, top - 10, 'old system deleted', { cls: 'note' }),

    text(20, rewrite + 4, 'rewrite'),
    line(left, rewrite, deleted, rewrite, 'ghost'),
    release(deleted, rewrite),
    text(left, rewrite - 10, 'nothing reaches users until the switch', { cls: 'note' }),

    timeAxis(left, 704, 366),
  ],
};
