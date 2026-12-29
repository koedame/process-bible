import { branchLine, commit, event, gate, line, path, returnArc, text, timeAxis } from '../lib/draw.js';

const general = 138;
const detailed = 318;

const observed = [44, 60, 76, 92, 108, 124, 140, 156];
const personas = [[238, 200], [250, 222], [262, 244]];
const [requirementsAt, frameworkFrom, frameworkTo, designDone, end] = [322, 366, 436, 604, 700];
const refinement = [[490, 182], [540, 232], [590, detailed]];

const phase = (x, name) => text(x, 76, name, { cls: 'strong', anchor: 'middle' });

export default {
  file: 'processes/goal-directed-design.svg',
  title: 'Goal-Directed Design: up from observed people to a few personas, then down from a framework to fine detail',
  shows: ['time', 'abstraction-level', 'gate'],
  height: 420,
  body: () => [
    text(20, 22, 'Up from particular people to a few personas,', { cls: 'strong' }),
    text(20, 40, 'then down from a framework to the pixel.', { cls: 'strong' }),
    text(20, 57, 'Schematic. Height is how general (top) or detailed (bottom) the work is. Dots are not counts.', { cls: 'note' }),

    phase(100, 'Research'),
    phase(222, 'Modeling'),
    phase(320, 'Requirements'),
    phase(424, 'Framework'),
    phase(528, 'Refinement'),
    phase(660, 'Support'),
    text(660, 93, '(2020 account)', { cls: 'note', anchor: 'middle' }),

    text(20, 102, 'general', { cls: 'note' }),
    text(20, 378, 'detailed', { cls: 'note' }),

    observed.map((x, i) => [commit(x, detailed), branchLine(x, detailed, ...personas[i % 3])]),
    personas.map(([x, y]) => [event(x, y), branchLine(x, y, requirementsAt, general)]),
    event(requirementsAt, general),
    line(requirementsAt, general, frameworkTo, general, 'work'),
    event((frameworkFrom + frameworkTo) / 2, general),

    branchLine(frameworkTo, general, ...refinement[0]),
    branchLine(...refinement[0], ...refinement[1]),
    branchLine(...refinement[1], ...refinement[2]),
    refinement.map(([x, y]) => event(x, y)),
    returnArc(540, 490, 222, 70, { optional: true, endY: 172 }),
    text(556, 162, 'iterate', { cls: 'on-loop' }),

    text(100, 342, 'people observed', { anchor: 'middle' }),
    text(100, 359, 'and interviewed', { anchor: 'middle' }),
    text(214, 180, 'personas', { anchor: 'middle' }),
    text(402, 164, 'scenarios drive', { cls: 'note', anchor: 'middle' }),
    text(402, 181, 'the steps from here', { cls: 'note', anchor: 'middle' }),

    gate(designDone, detailed - 34, 68),
    text(designDone, 372, 'design complete,', { anchor: 'middle' }),
    text(designDone, 389, 'then programming (2001)', { anchor: 'middle' }),
    path(`M${designDone + 4} ${detailed}H${end}`, 'ghost'),
    text(660, 250, 'designers', { cls: 'note', anchor: 'middle' }),
    text(660, 267, 'answer', { cls: 'note', anchor: 'middle' }),
    text(660, 284, 'developers', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 398),
  ],
};
