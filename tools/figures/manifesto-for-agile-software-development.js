import { delayArc, event, line, release, span, text, timeAxis } from '../lib/draw.js';

const start = 40;
const end = 680;
const upper = 190;
const lower = 338;
const step = 80;
const deliveries = Array.from({ length: 8 }, (_, i) => start + step * (i + 1));

export default {
  file: 'processes/manifesto-for-agile-software-development.svg',
  title: 'Manifesto for Agile Software Development: working software delivered often is judged soon, delivered once it is judged late',
  shows: ['time', 'feedback-delay'],
  height: 440,
  body: () => [
    text(20, 24, 'Delivering working software often shortens the wait before anyone can judge it.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The same stretch of time, with two ways of delivering.', { cls: 'note' }),

    text(start, 76, 'Delivered once, at the end', { cls: 'on-loop strong' }),
    line(start, upper, end, upper, 'work'),
    delayArc(start, end, upper - 8, 62),
    text(360, 144, 'one long wait', { cls: 'on-loop', anchor: 'middle' }),
    event(start, upper),
    release(end, upper, 38),
    [200, 360, 520].map((x) => event(x, upper)),
    text(120, upper + 24, 'requirements', { cls: 'note', anchor: 'middle' }),
    text(280, upper + 24, 'design', { cls: 'note', anchor: 'middle' }),
    text(440, upper + 24, 'code', { cls: 'note', anchor: 'middle' }),
    text(600, upper + 24, 'test', { cls: 'note', anchor: 'middle' }),

    text(start, 248, 'Delivered every couple of weeks to months, as the principles ask', { cls: 'on-loop strong' }),
    line(start, lower, end, lower, 'work'),
    [start, ...deliveries.slice(0, -1)].map((x) => delayArc(x, x + step, lower - 8, 36)),
    event(start, lower),
    deliveries.map((x) => release(x, lower, 30)),
    text(start, lower + 24, 'each delivery is judged when it arrives, and a changed requirement goes into the next', { cls: 'note' }),

    span(deliveries[0], deliveries[1], 388),
    text(deliveries[1] + 10, 392, 'shorter is preferred', { cls: 'note' }),

    timeAxis(20, 704, 414),
  ],
};
