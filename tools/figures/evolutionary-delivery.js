import { delayArc, event, line, reject, release, text, timeAxis } from '../lib/draw.js';

const start = 120;
const step = 54;
const steps = 10;
const end = start + step * steps;
const starts = Array.from({ length: steps }, (_, i) => start + step * i);

const once = 138;
const many = 238;
const floor = 440;
const goal = 120;
const dropped = 4;
const levels = [22, 36, 52, 52, 66, 78, 90, 100, 110, goal];

export default {
  file: 'processes/evolutionary-delivery.svg',
  title: 'Evolutionary Delivery: small delivered steps, each measured against a goal, on one time axis',
  shows: ['time', 'feedback-delay'],
  height: 498,
  body: () => [
    text(20, 24, 'Each small delivery is measured, and the measurement picks the next step.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Step count and levels are invented. An arc runs from a plan to its judgement.', { cls: 'note' }),

    text(20, 74, 'One delivery at the end, for comparison', { cls: 'strong' }),
    line(start, once, end, once, 'work'),
    delayArc(start, end, once - 8, 36),
    event(start, once),
    release(end, once, 34),
    text(470, 80, 'stakeholders judge it once', { cls: 'on-loop', anchor: 'middle' }),

    text(20, 178, 'Evo: something delivered to stakeholders at the end of every step', { cls: 'strong' }),
    line(start, many, end, many, 'work'),
    starts.map((x) => delayArc(x, x + step, many - 8, 24)),
    [...starts, end].map((x) => event(x, many)),
    text(start, many + 24, 'plan one step', { cls: 'note' }),
    text(start + step, many + 42, 'deliver, measure, plan the next', { cls: 'note' }),

    text(20, 342, 'Height:', { cls: 'note' }),
    text(20, 359, 'measured', { cls: 'note' }),
    text(20, 376, 'level of', { cls: 'note' }),
    text(20, 393, 'a goal', { cls: 'note' }),
    line(start, floor - goal, 696, floor - goal, 'axis optional'),
    text(start, floor - goal - 8, 'goal level, set as a number before building', { cls: 'note' }),
    line(start, floor, end, floor, 'axis'),
    levels.map((level, i) => (i + 1 === dropped ? [] : release(start + step * (i + 1), floor, level))),
    line(start + step * dropped, floor, start + step * dropped, floor - 24, 'ghost'),
    reject(start + step * dropped, floor - 30),
    text(start + step * dropped, floor + 18, 'a failed step can be abandoned', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 470),
  ],
};
