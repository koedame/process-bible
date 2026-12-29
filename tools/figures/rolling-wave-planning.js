import { line, text, timeAxis, timebox } from '../lib/draw.js';

const [start, end] = [150, 694];
const step = 88;

const row = (index) => {
  const y = 76 + index * 82;
  const now = start + index * step;
  const small = [0, 1, 2, 3].map((i) => timebox(now + i * 30 + 3, now + i * 30 + 29, y, 40));
  const coarseFrom = now + 123;
  const middle = coarseFrom + (end - coarseFrom) / 2;
  return [
    text(20, y + 25, `date ${index + 1}`, { cls: 'strong' }),
    index ? line(start, y + 20, now - 6, y + 20, 'done') : [],
    small,
    timebox(coarseFrom, middle - 3, y, 40),
    timebox(middle + 3, end, y, 40),
    line(now, y - 8, now, y + 48, 'measure'),
  ];
};

export default {
  file: 'processes/rolling-wave-planning.svg',
  title: 'Rolling-wave planning: the same plan at three dates, detailed near now and coarse further off',
  shows: ['time'],
  height: 372,
  body: () => [
    text(20, 24, 'At each date, only the work just ahead is cut into small tasks.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Block sizes are invented. The upright mark is that date.', { cls: 'note' }),
    [0, 1, 2].map(row),
    text(start, 326, 'small blocks: detailed tasks', { cls: 'note' }),
    text(end, 326, 'large blocks: summary tasks, still on the plan', { cls: 'note', anchor: 'end' }),
    timeAxis(start, 704, 350),
  ],
};
