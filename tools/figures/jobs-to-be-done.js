import { arrowHead, branchLine, event, line, path, reject, span, text, timeAxis } from '../lib/draw.js';

// Top: one buyer's switch. Height is the solution in use.
const oldY = 206;
const newY = 126;
const [first, leave, arrive] = [150, 330, 430];

const force = (x, from, to) => [line(x, from, x, to, 'measure'), arrowHead(x, to, to < from ? -Math.PI / 2 : Math.PI / 2, 'ink-fill')];

// Bottom: one job in eight ordered steps, each with desired outcomes.
const steps = ['define', 'locate', 'prepare', 'confirm', 'execute', 'monitor', 'modify', 'conclude'];
const stepX = (i) => 62 + i * 85;
const jobY = 378;
const underserved = new Set(['1:1', '4:0', '4:2', '6:1']);

const outcomes = (i) =>
  [0, 1, 2].map((j) => {
    const y = jobY + 40 + j * 16;
    return underserved.has(`${i}:${j}`) ? line(stepX(i) - 17, y, stepX(i) + 17, y, 'urgent') : line(stepX(i) - 17, y, stepX(i) + 17, y, 'axis');
  });

export default {
  file: 'processes/jobs-to-be-done.svg',
  title: 'Jobs to Be Done: a buyer switching solutions, and one job split into steps with desired outcomes',
  shows: ['time'],
  height: 532,
  body: () => [
    text(20, 24, 'Two ways to study a job: one buyer’s switch, or every step of the job.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The number of outcomes and which are marked are invented.', { cls: 'note' }),

    text(20, 72, 'Moesta: the switch', { cls: 'strong' }),
    text(20, newY + 4, 'new solution'),
    text(20, oldY + 4, 'old solution'),
    line(120, oldY, leave, oldY, 'work'),
    branchLine(leave, oldY, arrive, newY),
    line(arrive, newY, 690, newY, 'work'),
    path(`M${leave} ${oldY}H${leave + 40}`, 'ghost'),
    reject(leave + 46, oldY),
    text(leave + 58, oldY + 5, 'old one fired', { cls: 'note' }),
    event(arrive, newY),
    [500, 555, 610, 665].map((x) => event(x, newY)),
    text(arrive, newY - 14, 'big hire', { anchor: 'middle' }),
    text(582, newY - 14, 'little hires: each use', { anchor: 'middle' }),
    force(310, 188, 144),
    text(302, 160, 'push and pull', { anchor: 'end' }),
    force(446, 158, 198),
    text(456, 176, 'anxiety and habit'),
    text(456, 192, 'holding back: our reading', { cls: 'note' }),
    span(first, arrive, 232),
    text((first + arrive) / 2, 251, 'what the interview reconstructs afterwards', { cls: 'note', anchor: 'middle' }),
    timeAxis(120, 704, 268),

    text(20, 320, 'Ulwick: the job in steps', { cls: 'strong' }),
    text(700, 320, 'products change, the job stays', { cls: 'note', anchor: 'end' }),
    line(stepX(0), jobY, stepX(7), jobY, 'work'),
    steps.map((name, i) => [event(stepX(i), jobY), text(stepX(i), jobY - 14, name, { anchor: 'middle' }), outcomes(i)]),
    line(20, 478, 44, 478, 'urgent'),
    text(52, 483, 'outcome rated important and poorly served', { cls: 'on-urgent' }),
    timeAxis(20, 704, 506, 'order of the steps'),
  ],
};
