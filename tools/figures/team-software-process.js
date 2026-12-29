import { delayArc, event, line, span, text, timeAxis, timebox } from '../lib/draw.js';

const y = 240;
const week = 34;
const launch = 40;
const first = 96;
const replan = first + week * 7;
const second = replan + 56;
const end = second + week * 7;
const weeks = (from) => Array.from({ length: 8 }, (_, i) => from + week * i);

const cycle = (from) => [
  weeks(from).slice(0, -1).map((x) => delayArc(x, x + week, y - 8, 18)),
  weeks(from).map((x) => event(x, y)),
];

export default {
  file: 'processes/team-software-process.svg',
  title: 'Team Software Process: a launch plans each cycle, and the team checks the plan every week',
  shows: ['time', 'feedback-delay'],
  height: 420,
  body: () => [
    text(20, 24, 'Two loops: the plan is checked and adjusted every week, and remade for each cycle.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The number of weeks in a cycle is not fixed by this figure.', { cls: 'note' }),

    timebox(launch - 8, first - 8, 74, 214),
    timebox(replan + 8, second - 8, 74, 214),
    text(launch - 4, 92, 'Launch', { cls: 'strong' }),
    text(replan + 12, 92, 'Replan', { cls: 'strong' }),

    line(launch, y, end + 20, y, 'work'),
    event(launch, y),
    cycle(first),
    cycle(second),
    event(end + 36, y),
    line(end + 20, y, end + 30, y, 'work'),

    delayArc(first, replan + 14, y - 8, 96),
    delayArc(second, end + 36, y - 8, 96),
    text(first + 118, 122, 'the plan for a cycle', { cls: 'on-loop', anchor: 'middle' }),
    text(second + 130, 122, 'the plan for the next cycle', { cls: 'on-loop', anchor: 'middle' }),
    text(first + 118, 204, 'weekly: plan against actual', { cls: 'on-loop', anchor: 'middle' }),

    text(launch - 8, y + 70, 'goals, roles,', { cls: 'note' }),
    text(launch - 8, y + 87, 'task plan,', { cls: 'note' }),
    text(launch - 8, y + 104, 'quality and', { cls: 'note' }),
    text(launch - 8, y + 121, 'risk plans', { cls: 'note' }),
    text(replan + 4, y + 70, 'the team replans', { cls: 'note' }),
    text(replan + 4, y + 87, 'from its own data', { cls: 'note' }),
    text(704, y + 70, 'completion', { cls: 'note', anchor: 'end' }),

    span(first, first + week, y + 30),
    text(first + week + 10, y + 34, '1 week', { cls: 'note' }),

    timeAxis(20, 704, 392),
  ],
};
