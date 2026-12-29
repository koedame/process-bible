import { branchLine, event, line, span, text, timeAxis } from '../lib/draw.js';

const upper = 120;
const lower = 220;
const startX = 60;
const endX = 640;
const middle = 170;

export default {
  file: 'processes/critical-path-method.svg',
  title: 'Critical Path Method: the longer path decides the end date and the shorter path has float',
  shows: ['time', 'branch-merge'],
  height: 340,
  body: () => [
    text(20, 24, 'The longest path of dependent tasks sets the earliest finish.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Dots are events; a segment is one activity, as long as its duration.', { cls: 'note' }),

    branchLine(startX, middle, 130, upper, 'urgent'),
    line(130, upper, 570, upper, 'urgent'),
    branchLine(570, upper, endX, middle, 'urgent'),
    [130, 300, 450, 570].map((x) => event(x, upper)),
    text(350, upper - 18, 'critical path: no float', { cls: 'on-urgent', anchor: 'middle' }),

    branchLine(startX, middle, 130, lower),
    line(130, lower, 420, lower, 'work'),
    line(420, lower, 570, lower, 'ghost'),
    branchLine(570, lower, endX, middle),
    [130, 280, 420].map((x) => event(x, lower)),
    span(420, 570, lower + 22),
    text(495, lower + 46, 'float', { anchor: 'middle' }),
    text(260, lower + 46, 'shorter path', { cls: 'note', anchor: 'middle' }),

    event(startX, middle),
    event(endX, middle),
    text(startX, middle + 34, 'start', { cls: 'note', anchor: 'middle' }),
    text(endX + 20, middle + 34, 'finish', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 302),
  ],
};
