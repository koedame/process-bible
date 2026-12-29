import { delayArc, event, line, release, span, text, timeAxis, timebox } from '../lib/draw.js';

const y = 250;
const start = 60;
const iteration = 160;
const iterations = [0, 1, 2, 3].map((i) => start + iteration * i);
const end = start + iteration * 4;
const integration = 80;
const test = 16;

const every = (step) => Array.from({ length: (end - start) / step }, (_, i) => start + step * i);

export default {
  file: 'processes/extreme-programming.svg',
  title: 'Extreme Programming: feedback loops of four lengths on one time axis, from a unit test to a release',
  shows: ['time', 'feedback-delay'],
  height: 456,
  body: () => [
    text(20, 24, 'Code is checked within hours; what to build is judged over weeks and months.', { cls: 'strong' }),
    text(20, 44, 'Schematic, not to scale. An arc runs from where work starts to where it is checked.', { cls: 'note' }),

    iterations.map((x) => timebox(x + 1, x + iteration - 1, 62, 290)),
    iterations.map((x, i) => text(x + iteration / 2, 222, `iteration ${i + 1}`, { cls: 'note', anchor: 'middle' })),

    line(start, y, end, y, 'work'),

    delayArc(start, end, y - 8, 150),
    text(380, 80, 'release: the plan meets real use (our reading)', { cls: 'on-loop strong', anchor: 'middle' }),

    iterations.map((x) => delayArc(x, x + iteration, y - 8, 56)),
    text(380, 162, 'iteration: the customer’s tests judge the stories', { cls: 'on-loop strong', anchor: 'middle' }),

    iterations.map((x) => event(x, y)),
    release(end, y, 40),

    every(test).map((x) => delayArc(x, x + test, y + 8, -9)),
    every(integration).map((x) => delayArc(x, x + integration, y + 8, -52, { endY: y + 10 })),
    text(380, 330, 'integration: the whole system is built and tested, every few hours at most', { cls: 'on-loop', anchor: 'middle' }),
    text(380, 347, 'small arcs: a unit test, written first, in very short cycles', { cls: 'on-loop', anchor: 'middle' }),

    span(start, start + iteration, 378),
    text(start + iteration + 10, 382, 'one to a few weeks', { cls: 'note' }),
    span(start, end, 404),
    text(380, 422, 'one release: two to three months at most, then daily to monthly', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 432),
  ],
};
