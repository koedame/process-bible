import { arrowHead, branchLine, event, line, reject, returnArc, text, timeAxis } from '../lib/draw.js';

const [outcome, listed, target, solved, tested, dropped, refined] = [40, 200, 300, 420, 500, 556, 692];
const root = 214;
const chosen = 270;
const column = (x, name, detail) => [text(x, 70, name, { cls: 'strong', anchor: 'middle' }), text(x, 87, detail, { cls: 'note', anchor: 'middle' })];
const interviews = Array.from({ length: 14 }, (_, i) => event(52 + i * 47, 432));

export default {
  file: 'processes/continuous-discovery.svg',
  title: 'Continuous Discovery: one outcome widens into many opportunities, narrows to one, widens into three solutions and narrows by testing, while interviews continue every week',
  shows: ['time', 'divergence-convergence'],
  height: 494,
  body: () => [
    text(20, 24, 'Height is the range of options open. It widens twice under one outcome.', { cls: 'strong' }),
    text(20, 42, 'Schematic. A first pass through the levels of the tree; line counts are examples.', { cls: 'note' }),

    column(72, 'Outcome', 'one'),
    column(212, 'Opportunities', 'many heard'),
    column(382, 'Solutions', 'three for one'),
    column(532, 'Assumption tests', 'drop or keep'),

    [112, 144, 176, 208].map((y) => [branchLine(outcome, root, listed, y), line(listed, y, 300, y, 'work')]),
    branchLine(outcome, root, listed, chosen),
    line(listed, chosen, target, chosen, 'work'),
    text(312, 124, 'no solutions for these yet', { cls: 'note' }),

    [238, chosen, 302].map((y) => branchLine(target, chosen, solved, y)),
    [238, 302].map((y) => [line(solved, y, tested, y, 'work'), line(tested + 8, y, dropped, y, 'ghost'), reject(dropped + 6, y)]),
    line(solved, chosen, refined - 6, chosen, 'work'),
    arrowHead(refined, chosen, 0, 'ink-fill'),
    [450, 500].map((x) => [238, chosen, 302].map((y) => event(x, y))),

    event(outcome, root),
    event(target, chosen),
    text(target - 8, chosen + 26, 'target', { anchor: 'end' }),
    text(700, 252, 'refine for delivery', { anchor: 'end' }),

    returnArc(dropped + 6, target - 2, 314, -54, { optional: true, endY: chosen + 40 }),
    text(470, 386, 'if the team cannot deliver on it, choose another opportunity', { cls: 'on-loop', anchor: 'middle' }),

    text(20, 416, 'Customer interviews, at least one a week, all the way through', { cls: 'note' }),
    interviews,
    timeAxis(20, 704, 462),
  ],
};
