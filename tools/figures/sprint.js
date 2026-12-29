import { delayArc, event, text, timeAxis, timebox, line, span } from '../lib/draw.js';

const start = 20;
const month = 320;
const week = month / 4;
const long = 176;
const short = 312;

const sprints = (y, length, count, rise) =>
  Array.from({ length: count }, (_, i) => {
    const from = start + 20 + length * i;
    const to = from + length;
    return [timebox(from + 2, to - 2, y - 46, 62), delayArc(from + 8, to - 8, y - 8, rise), event(from + 8, y), event(to - 8, y)];
  });

export default {
  file: 'processes/sprint.svg',
  title: 'Sprint: the length of the Sprint sets how long work runs before it is judged',
  shows: ['time', 'feedback-delay'],
  height: 420,
  body: () => [
    text(20, 24, 'The Sprint length sets how long work runs before a Sprint Review judges it.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The same two months, cut into Sprints of two different lengths.', { cls: 'note' }),

    text(40, 76, 'Sprints of one month, the longest allowed: two judgements', { cls: 'on-loop strong' }),
    line(40, long, 40 + month * 2, long, 'work'),
    sprints(long, month, 2, 52),
    text(40, long + 34, 'Planning', { cls: 'note' }),
    text(40 + month - 4, long + 34, 'Review', { cls: 'note', anchor: 'end' }),

    text(40, 244, 'Sprints of one week: eight judgements', { cls: 'on-loop strong' }),
    line(40, short, 40 + month * 2, short, 'work'),
    sprints(short, week, 8, 26),

    span(40, 40 + week, 348),
    text(40 + week + 10, 352, 'one week; the end date does not move', { cls: 'note' }),
    text(40, 376, 'The next Sprint starts as soon as this one ends. Unfinished items go back to the Product Backlog.', { cls: 'note' }),

    timeAxis(20, 704, 394),
  ],
};
