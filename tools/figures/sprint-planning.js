import { line, span, text, timeAxis, timebox, event } from '../lib/draw.js';

const backlog = 80;
const planFrom = 230;
const planTo = 420;
const pick = 330;
const work = 500;
const middle = 230;

const waiting = [92, 120, 148, 176, 204, 232, 260, 288, 316, 344];
const chosen = [3, 5, 6];
const stories = chosen.map((i) => waiting[i]);
const targets = [190, 230, 270];
const tasks = targets.map((y) => [-26, -9, 9, 26].map((d) => [y, y + d * 1.0 + (y - middle) * 1.0]));

export default {
  file: 'processes/sprint-planning.svg',
  title: 'Sprint Planning: many backlog items narrow to a few under one goal, then split into day-sized work',
  shows: ['time', 'divergence-convergence'],
  height: 452,
  body: () => [
    text(20, 22, 'Planning narrows the work to one goal,', { cls: 'strong' }),
    text(20, 40, 'then often splits it into pieces of a day or less.', { cls: 'strong' }),
    text(20, 58, 'Schematic. Height is the number of separate pieces of work, one line each.', { cls: 'note' }),

    timebox(planFrom, planTo, 64, 318),
    text(planFrom + 8, 82, 'Sprint Planning', { cls: 'note' }),

    text(20, 76, 'Product Backlog', { cls: 'note' }),
    waiting.map((y) => line(20, y, planFrom - 20, y, 'work')),
    waiting.map((y, i) => (chosen.includes(i) ? [] : line(planFrom - 20, y, planFrom + 24, y, 'ghost'))),
    chosen.map((i, k) => line(planFrom - 20, waiting[i], pick, targets[k], 'work')),

    event(pick, targets[0]),
    event(pick, targets[1]),
    event(pick, targets[2]),
    text(pick - 30, 112, 'a few items', { cls: 'on-work', anchor: 'middle' }),
    text(pick - 30, 129, 'for one goal', { cls: 'on-work', anchor: 'middle' }),

    targets.map((y, k) => [-24, -8, 8, 24].map((d) => line(pick, y, work, y + d + (y - middle) * 1.5, 'work'))),
    targets.map((y) => [-24, -8, 8, 24].map((d) => line(work, y + d + (y - middle) * 1.5, 700, y + d + (y - middle) * 1.5, 'work'))),

    text(700, 96, 'tasks of one day or less', { cls: 'on-work', anchor: 'end' }),
    text(planFrom + 8, 366, 'the rest stay in the backlog', { cls: 'note' }),
    text(700, 382, 'worked on in the Sprint', { cls: 'note', anchor: 'end' }),

    span(planFrom, planTo, 400),
    text(planTo + 10, 404, '8 hours at most for a one-month Sprint', { cls: 'note' }),

    timeAxis(20, 704, 424),
  ],
};
