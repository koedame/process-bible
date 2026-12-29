import { line, path, text, timeAxis } from '../lib/draw.js';

const today = 430;
const base = 338;

export default {
  file: 'processes/earned-value-management.svg',
  title: 'Earned value: planned value, earned value and actual cost compared at one date',
  shows: ['time'],
  height: 396,
  body: () => [
    text(20, 24, 'At one date, three amounts of money give two gaps.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The curves and values are invented.', { cls: 'note' }),
    line(60, base, 60, 70, 'axis'),
    text(68, 76, 'money', { cls: 'note' }),

    path(`M60 ${base}C220 320 320 230 ${today} 190`, 'loop'),
    path(`M60 ${base}C200 310 300 170 ${today} 130`, 'urgent'),
    path(`M60 ${base}C230 330 330 290 ${today} 250`, 'done'),
    line(today, 112, today, base, 'axis'),
    text(today, 102, 'today', { anchor: 'middle' }),

    line(today - 14, 130, today - 14, 250, 'measure'),
    line(today - 20, 130, today - 8, 130, 'measure'),
    line(today - 20, 250, today - 8, 250, 'measure'),
    text(today - 24, 96, 'cost variance:', { cls: 'on-urgent', anchor: 'end' }),
    text(today - 24, 113, 'earned minus spent', { cls: 'note', anchor: 'end' }),

    line(today + 14, 190, today + 14, 250, 'measure'),
    line(today + 8, 190, today + 20, 190, 'measure'),
    line(today + 8, 250, today + 20, 250, 'measure'),
    text(today + 28, 217, 'schedule variance:', { cls: 'on-loop' }),
    text(today + 28, 234, 'earned minus planned', { cls: 'note' }),

    text(250, 130, 'actual cost', { cls: 'on-urgent', anchor: 'end' }),
    text(today + 28, 192, 'planned value', { cls: 'on-loop' }),
    text(today + 28, 259, 'earned value', { cls: 'on-done' }),

    timeAxis(60, 704, base + 30),
  ],
};
