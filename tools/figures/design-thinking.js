import { branchLine, event, line, reject, returnArc, text, timeAxis } from '../lib/draw.js';

const y = 210;
const [start, gathered, framed, spread, built, tested] = [40, 140, 240, 350, 430, 590];

const fan = (from, to, ends) => ends.map((e) => branchLine(from, y, to, e));
const column = (x, name, note) => [text(x, 62, name, { cls: 'strong', anchor: 'middle' }), text(x, 79, note, { cls: 'note', anchor: 'middle' })];
const ideas = [118, 148, 178, 210, 242, 272, 302];
const carried = [[148, 178], [210, 210], [272, 242]];

export default {
  file: 'processes/design-thinking.svg',
  title: 'd.school design thinking: options widen and narrow, and testing sends work back to the prototypes or to the problem statement',
  shows: ['time', 'divergence-convergence'],
  height: 470,
  body: () => [
    text(20, 24, 'Height is how much is still open. Testing can send the work back.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The modes can also be taken in other orders.', { cls: 'note' }),

    column(90, 'Empathize', 'gather widely'),
    column(190, 'Define', 'narrow'),
    column(315, 'Ideate', 'go wide'),
    column(455, 'Prototype', 'rough and cheap'),
    column(590, 'Test', 'with users'),

    fan(start, gathered, [140, 175, 210, 245, 280]),
    [140, 175, 210, 245, 280].map((from) => branchLine(gathered, from, framed, y)),
    fan(framed, spread, ideas),
    carried.map(([from, to]) => [branchLine(spread, from, built, to), line(built, to, tested, to, 'work')]),
    [118, 178, 242, 302].map((e) => reject(spread + 5, e)),

    event(start, y),
    event(framed, y),
    carried.map(([, to]) => event(tested, to)),

    line(framed, y - 8, framed, 112, 'axis'),
    text(framed, 104, 'one problem statement', { cls: 'note', anchor: 'middle' }),
    text(465, 150, 'two or three ideas', { cls: 'note', anchor: 'middle' }),

    returnArc(tested - 8, built + 10, y + 42, -48),
    text(511, 322, 'refine the', { cls: 'on-loop', anchor: 'middle' }),
    text(511, 339, 'prototypes', { cls: 'on-loop', anchor: 'middle' }),
    returnArc(tested + 12, framed, y + 42, -170, { optional: true, endY: y + 10 }),
    text(415, 426, 'sometimes: the problem was framed wrong', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(20, 704, 442),
  ],
};
