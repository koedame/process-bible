import { event, line, polygon, text, timeAxis, timebox } from '../lib/draw.js';

const [start, middle, end] = [170, 430, 690];
const change = 320;
const answered = [[96, middle + 14], [258, 350], [298, 375]];
const rows = [
  ['targets', 218, [220, 470]],
  ['forecasts', 258, [190, 270, 350, 430, 510, 590, 670]],
  ['resources', 298, [240, 300, 375, 540, 640]],
];

export default {
  file: 'processes/beyond-budgeting.svg',
  title: 'A change in mid-year waits for the next yearly budget, while separate forecasts and resource decisions can answer it sooner',
  shows: ['time'],
  height: 372,
  body: () => [
    text(20, 24, 'A change in mid-year waits for the next budget, but not for a forecast.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The dots are invented moments of decision; a diamond is something changing.', { cls: 'note' }),

    text(20, 90, 'annual budget', { cls: 'strong' }),
    text(20, 107, 'all three fixed', { cls: 'note' }),
    timebox(start, middle - 4, 76, 40),
    timebox(middle + 4, end, 76, 40),
    event(start + 10, 96),
    event(middle + 14, 96),
    text(230, 144, 'year one', { cls: 'note', anchor: 'middle' }),
    text((middle + end) / 2, 144, 'year two', { cls: 'note', anchor: 'middle' }),

    text(20, 184, 'Beyond Budgeting', { cls: 'strong' }),
    rows.map(([name, y, moments]) => [
      text(20, y + 5, name),
      line(start, y, end, y, 'axis'),
      moments.map((x) => event(x, y)),
    ]),
    line(change, 104, change, 322, 'ghost'),
    answered.map(([y, at]) => line(change, y, at - 7, y, 'wait')),
    polygon([[change, 88], [change + 8, 96], [change, 104], [change - 8, 96]], 'urgent-fill'),
    text(change, 70, 'something changes', { cls: 'on-urgent', anchor: 'middle' }),
    text(382, 90, 'waits', { cls: 'on-wait', anchor: 'middle' }),
    timeAxis(start, 704, 350),
  ],
};
