import { line, text, timeAxis, gate } from '../lib/draw.js';

const base = 330;
const step = 16;
const done = [[90, 1], [130, 2], [170, 3], [230, 4], [270, 5], [310, 6], [370, 7]];
const now = 390;
const date = 610;
const total = 74;
const rate = 7 / (now - 70);
const projected = 7 + rate * (date - now);
const y = (count) => base - count * step;

const steps = done.map(([x, count], i) => [
  line(i ? done[i - 1][0] : 70, y(count - 1), x, y(count - 1), 'done'),
  line(x, y(count - 1), x, y(count), 'done'),
]);

export default {
  file: 'processes/noestimates.svg',
  title: 'NoEstimates: finished items are counted over time and the rate is projected to a date',
  shows: ['time'],
  height: 420,
  body: () => [
    text(20, 24, 'Count finished items, extend the rate to the date, and decide what will not fit.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Each step up is one finished item.', { cls: 'note' }),

    text(20, 66, 'items', { cls: 'note' }),
    line(56, base, 56, 76, 'axis'),

    line(70, total, 700, total, 'ghost'),
    text(70, total - 8, 'the list today (it can grow)', { cls: 'note' }),

    steps,
    line(done[done.length - 1][0], y(7), now, y(7), 'done'),
    line(now, y(7), date, y(projected), 'ghost'),

    gate(date, y(projected) - 4, base - y(projected) + 4),
    line(date + 14, total + 2, date + 14, y(projected) - 2, 'measure'),
    text(date + 22, (total + y(projected)) / 2 - 4, 'deliver or', { cls: 'on-urgent' }),
    text(date + 22, (total + y(projected)) / 2 + 13, 'remove?', { cls: 'on-urgent' }),

    text(date - 10, base - 10, 'the date', { cls: 'note', anchor: 'end' }),
    text(now, y(7) + 22, 'today', { cls: 'note' }),
    text(150, y(6) - 6, 'delivered so far', { cls: 'on-done' }),
    text(date - 60, y(projected) - 12, 'forecast', { cls: 'note', anchor: 'end' }),

    timeAxis(56, 704, 368),
  ],
};
