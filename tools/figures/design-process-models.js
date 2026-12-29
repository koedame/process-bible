import { branchLine, event, gate, line, reject, returnArc, span, text, timeAxis, timebox } from '../lib/draw.js';

const [start, explore, problem, ideas, chosen, built, tried] = [140, 205, 270, 345, 420, 500, 590];
const [mapY, modeY, weekY] = [168, 348, 500];

const fan = (from, to, y, ends) => ends.map((end) => branchLine(from, y, to, end));
const spread = (y, reach) => [-reach, -reach / 3, reach / 3, reach].map((offset) => y + offset);
const both = (from, middle, to, y, reach) => [fan(from, middle, y, spread(y, reach)), spread(y, reach).map((end) => branchLine(middle, end, to, y))];
const name = (y, first, second, note) => [text(16, y, first, { cls: 'strong' }), text(16, y + 18, second, { cls: 'strong' }), text(16, y + 36, note, { cls: 'note' })];
const under = (y, x, label) => text(x, y + 60, label, { cls: 'note', anchor: 'middle' });
const column = (x, first, second) => [text(x, 66, first, { cls: 'note', anchor: 'middle' }), text(x, 82, second, { cls: 'note', anchor: 'middle' })];

const weeks = (n) => start + n * 45;

export default {
  file: 'compare/design-process-models.svg',
  title: 'Double Diamond, design thinking and the Design Sprint: one piece of design work drawn three times, with where options widen, where the people affected come in, and which lengths the sources give',
  shows: ['time', 'divergence-convergence'],
  height: 724,
  body: () => [
    text(20, 24, 'All three open and close twice. They differ in when users come in and in the clock.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Height is the range of options. Left to right is order of work, not a clock.', { cls: 'note' }),

    column(explore, 'open up the', 'problem'),
    column(problem, 'settle', 'on one'),
    column(ideas, 'open up', 'answers'),
    column(chosen, 'choose', ''),
    column(built, 'make', ''),
    column(tried, 'try', ''),

    name(mapY - 10, 'Double', 'Diamond', 'two diamonds'),
    both(start, explore, problem, mapY, 39),
    fan(problem, ideas, mapY, spread(mapY, 39)),
    spread(mapY, 39).map((end) => branchLine(ideas, end, tried, mapY)),
    returnArc(tried, problem + 8, mapY - 12, 46, { optional: true }),
    text(430, mapY - 66, 'learning can reopen a diamond', { cls: 'on-loop', anchor: 'middle' }),
    event(explore, mapY),
    text(explore, mapY - 50, 'users', { cls: 'strong', anchor: 'middle' }),
    under(mapY, explore, 'Discover'),
    under(mapY, problem, 'Define'),
    under(mapY, ideas, 'Develop'),
    under(mapY, 470, 'Deliver: test small'),

    name(modeY - 10, 'Design', 'thinking', 'five modes'),
    both(start, explore, problem, modeY, 39),
    fan(problem, ideas, modeY, spread(modeY, 39)),
    [-39, 39].map((offset) => reject(ideas + 5, modeY + offset)),
    [-13, 13].map((offset) => [branchLine(ideas, modeY + offset, chosen, modeY + offset), line(chosen, modeY + offset, tried - 30, modeY + offset, 'work'), branchLine(tried - 30, modeY + offset, tried, modeY)]),
    returnArc(tried, problem + 8, modeY - 22, 46, { optional: true }),
    text(430, modeY - 76, 'testing can reframe the problem', { cls: 'on-loop', anchor: 'middle' }),
    event(explore, modeY),
    text(explore, modeY - 50, 'users', { cls: 'strong', anchor: 'middle' }),
    event(tried, modeY),
    text(tried + 12, modeY + 5, 'users', { cls: 'strong' }),
    under(modeY, explore, 'Empathize'),
    under(modeY, problem + 8, 'Define'),
    under(modeY, ideas, 'Ideate'),
    under(modeY, built, 'Prototype'),
    under(modeY, tried, 'Test'),

    name(weekY - 10, 'Design', 'Sprint', 'five days'),
    both(start, explore, problem, weekY, 27),
    fan(problem, ideas, weekY, spread(weekY, 39)),
    spread(weekY, 39).map((end) => branchLine(ideas, end, chosen, weekY)),
    gate(chosen, weekY - 24, 48),
    line(chosen, weekY, tried, weekY, 'work'),
    event(tried, weekY),
    text(tried + 12, weekY + 5, 'users', { cls: 'strong' }),
    text(chosen, weekY - 48, 'the Decider', { anchor: 'middle' }),
    under(weekY, explore, 'Monday'),
    under(weekY, ideas, 'Tuesday'),
    under(weekY, chosen + 6, 'Wednesday'),
    under(weekY, built + 6, 'Thursday'),
    under(weekY, tried, 'Friday'),
    text(start, weekY + 84, 'Before Monday: user research, which one course study says belongs there.', { cls: 'note' }),

    text(20, 624, 'Lengths the sources give, on one scale', { cls: 'strong' }),
    timebox(weeks(0), weeks(1), 636, 20),
    text(weeks(1) + 8, 651, 'Design Sprint: one week', {}),
    text(weeks(7.5), 668, 'one double-diamond form of design thinking', { cls: 'note', anchor: 'middle' }),
    span(weeks(3), weeks(12), 678),
    text(weeks(12), 651, 'Double Diamond, d.school modes: none', { cls: 'note', anchor: 'end' }),
    timeAxis(start, 704, 692, ''),
    [0, 3, 6, 9, 12].map((n) => text(weeks(n), 710, n ? `${n} weeks` : '0', { cls: 'note', anchor: n === 12 ? 'end' : 'middle' })),
  ],
};
