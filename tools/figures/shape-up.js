import { gate, handoff, line, reject, release, span, text, timeAxis, timebox } from '../lib/draw.js';

const cycle1 = [112, 328];
const cycle2 = [400, 616];
const bets = [364, 652];
const shaping = 130;
const first = 236;
const second = 290;

export default {
  file: 'processes/shape-up.svg',
  title: 'Shape Up over two cycles: shaping runs beside building, a betting table in each cool-down decides what is built, and by default unfinished work gets no extension and returns to shaping',
  shows: ['time', 'gate', 'handoff'],
  height: 424,
  body: () => [
    text(20, 24, 'Work is shaped beside the building, then bet for one cycle.', { cls: 'strong' }),
    text(20, 44, 'Schematic of two cycles. The projects and their number are illustrative.', { cls: 'note' }),

    text(220, 76, 'cycle 1', { cls: 'strong', anchor: 'middle' }),
    text(364, 76, 'cool-down', { cls: 'strong', anchor: 'middle' }),
    text(508, 76, 'cycle 2', { cls: 'strong', anchor: 'middle' }),
    text(652, 76, 'cool-down', { cls: 'strong', anchor: 'middle' }),

    timebox(cycle1[0] + 1, cycle1[1] - 1, 204, 112),
    timebox(cycle2[0] + 1, cycle2[1] - 1, 204, 112),

    text(20, shaping + 2, 'shaping'),
    text(20, shaping + 20, 'senior group', { cls: 'note' }),
    text(20, first + 22, 'building'),
    text(20, first + 40, 'small teams', { cls: 'note' }),

    line(cycle1[0] + 4, shaping, 350, shaping, 'work'),
    text(220, shaping - 12, 'shape possible bets', { cls: 'note', anchor: 'middle' }),
    line(cycle2[0] + 4, shaping, 638, shaping, 'work'),
    text(548, shaping - 12, 'reshape, or shape anew', { cls: 'note', anchor: 'middle' }),

    bets.map((x) => gate(x, shaping - 24, 48)),
    text(bets[0], shaping - 32, 'betting table', { cls: 'note', anchor: 'middle' }),
    text(bets[1], shaping - 32, 'betting table', { cls: 'note', anchor: 'middle' }),

    handoff(bets[0] + 4, shaping + 8, cycle2[0] + 3, first - 3),
    line(cycle1[0] + 4, first, cycle1[1] - 4, first, 'work'),
    release(cycle1[1] - 4, first, 24),
    text(220, first - 12, 'deployed by the end', { cls: 'note', anchor: 'middle' }),
    line(cycle2[0] + 4, first, cycle2[1] - 4, first, 'work'),
    release(cycle2[1] - 4, first, 24),
    handoff(bets[1] + 4, shaping + 8, 690, first - 3),

    line(cycle1[0] + 4, second, cycle1[1] - 8, second, 'work'),
    reject(cycle1[1] - 4, second, 6),
    text(220, second + 19, 'not finished: the circuit breaker', { cls: 'note', anchor: 'middle' }),
    handoff(cycle1[1] + 2, second - 6, 470, shaping + 7),
    text(452, 172, 'no extension:', { cls: 'note' }),
    text(452, 189, 'back to shaping', { cls: 'note' }),

    span(cycle1[0], cycle1[1], 344),
    text(220, 366, 'six weeks', { cls: 'note', anchor: 'middle' }),
    span(cycle1[1], cycle2[0], 344),
    text(364, 366, 'two weeks', { cls: 'note', anchor: 'middle' }),
    text(364, 314, 'bug fixes', { cls: 'note', anchor: 'middle' }),
    text(652, 314, 'bug fixes', { cls: 'note', anchor: 'middle' }),
    text(704, first + 20, 'next cycle', { cls: 'note', anchor: 'end' }),

    timeAxis(20, 704, 396),
  ],
};
