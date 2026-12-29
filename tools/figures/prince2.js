import { delayArc, event, gate, handoff, line, text, timeAxis, timebox } from '../lib/draw.js';

const y = 310;
const bounds = [70, 260, 450, 640];
const exception = 420;

export default {
  file: 'processes/prince2.svg',
  title: 'PRINCE2: the board decides at stage boundaries and is otherwise called only by exception',
  shows: ['time', 'gate', 'handoff'],
  height: 430,
  body: () => [
    text(20, 24, 'The board acts at boundaries, and inside a stage only by exception.', { cls: 'strong' }),
    text(20, 44, 'Schematic. A bar is a board decision to continue or stop.', { cls: 'note' }),

    text(20, 88, 'Project board', { cls: 'strong' }),
    line(20, 100, 700, 100, 'axis'),
    text(bounds[0] + 14, 240, 'Project manager', { cls: 'strong' }),
    line(70, y, 640, y, 'work'),

    bounds.slice(0, 3).map((x, i) => [timebox(x + 6, bounds[i + 1] - 6, 276, 56), text(x + 16, 327, `stage ${i + 1}`, { cls: 'note' })]),
    bounds.map((x) => [gate(x, 92, 230), event(x, 100)]),
    text(bounds[0] + 14, 120, 'authorize', { cls: 'note' }),
    text(bounds[1] + 14, 120, 'continue?', { cls: 'note' }),
    text(bounds[2] + 14, 120, 'continue?', { cls: 'note' }),
    text(bounds[3] - 14, 120, 'close', { cls: 'note', anchor: 'end' }),

    event(exception, y),
    handoff(exception, y - 8, exception, 108),
    text(exception - 10, 170, 'exception: a', { cls: 'on-urgent', anchor: 'end' }),
    text(exception - 10, 187, 'tolerance limit', { cls: 'on-urgent', anchor: 'end' }),
    text(exception - 10, 204, 'is reached', { cls: 'on-urgent', anchor: 'end' }),

    delayArc(bounds[0] + 14, bounds[1] - 14, y - 8, 36),
    text(165, 186, 'stage plan judged', { cls: 'on-loop', anchor: 'middle' }),

    text(165, 356, 'the board steps in', { cls: 'note', anchor: 'middle' }),
    text(165, 373, 'only by exception', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 396),
  ],
};
