import { branchLine, event, line, polygon, reject, release, returnArc, text, timeAxis } from '../lib/draw.js';

const y = 212;
const [start, discovered, brief, developed, delivered] = [40, 196, 360, 520, 672];

const fan = (from, to, ends) => ends.map((end) => branchLine(from, y, to, end));
const dropped = (from, x, stubs) => stubs.map(([end, towards]) => [branchLine(from, end, x, towards, 'ghost'), reject(x + 5, towards)]);
const diamond = (left, middle, right) => polygon([[left, y], [middle, y - 128], [right, y], [middle, y + 128]], 'envelope');
const phase = (x, name, direction) => [text(x, 62, name, { cls: 'strong', anchor: 'middle' }), text(x, 79, direction, { cls: 'note', anchor: 'middle' })];

export default {
  file: 'processes/double-diamond.svg',
  title: 'Double Diamond: the range of open options widening and narrowing twice',
  shows: ['time', 'divergence-convergence'],
  height: 466,
  body: () => [
    text(20, 24, 'Height is the range of options still open: wide, narrow, wide, narrow.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The number of lines is not a target.', { cls: 'note' }),

    phase((start + discovered) / 2, 'Discover', 'open up'),
    phase((discovered + brief) / 2, 'Define', 'close down'),
    phase((brief + developed) / 2, 'Develop', 'open up'),
    phase((developed + delivered) / 2, 'Deliver', 'close down'),

    diamond(start, discovered, brief),
    diamond(brief, developed, delivered),

    fan(start, discovered, [112, 150, 190, 234, 274, 312]),
    [150, 190, 274].map((from) => branchLine(discovered, from, brief, y)),
    dropped(discovered, 232, [[112, 122], [234, 242], [312, 300]]),

    fan(brief, developed, [118, 165, 212, 259, 306]),
    [165, 259].map((from) => branchLine(developed, from, 608, y)),
    line(608, y, delivered, y, 'work'),
    dropped(developed, 556, [[118, 128], [212, 210], [306, 288]]),

    event(start, y),
    event(brief, y),
    release(delivered, y, 44),

    text(brief, 318, 'one brief:', { anchor: 'middle' }),
    text(brief, 335, 'the problem to solve', { cls: 'note', anchor: 'middle' }),
    line(brief, y + 8, brief, 300, 'axis'),
    text(706, 148, 'one solution', { anchor: 'end' }),
    returnArc(624, start, y + 8, -165, { optional: true }),
    text(360, 416, 'what the team learns can send it back to the start', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(20, 704, 438),
  ],
};
