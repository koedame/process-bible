import { branchLine, carry, delayArc, gate, line, release, text, timeAxis } from '../lib/draw.js';

const late = 150;
const first = 326;
const second = 404;

const loop = (from, to, y) => [line(from, y, to, y, 'work'), delayArc(from, to, y, 46), gate(to, y - 13, 26), text((from + to) / 2, y + 19, 'MVP', { cls: 'note', anchor: 'middle' })];

export default {
  file: 'processes/lean-startup.svg',
  title: 'Lean Startup: one long wait for customers to judge, compared with short Build-Measure-Learn loops that can change course',
  shows: ['time', 'feedback-delay', 'gate'],
  height: 484,
  body: () => [
    text(20, 24, 'Each arc is the wait until customers judge. Short arcs allow a change of course.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Lengths and the number of loops are not data.', { cls: 'note' }),

    text(20, 74, 'Perfect the product first'),
    line(40, late, 656, late, 'work'),
    delayArc(40, 656, late, 58),
    release(656, late, 30),
    text(656, late + 22, 'customers first see it', { cls: 'note', anchor: 'end' }),

    text(20, 224, 'Build, measure, learn'),
    text(700, 224, 'each bar: pivot or persevere?', { cls: 'note', anchor: 'end' }),

    loop(40, 160, first),
    line(160, first, 200, first, 'work'),
    carry([160], 200, first, 26),
    loop(200, 320, first),
    branchLine(320, first, 380, second),
    loop(380, 500, second),
    line(500, second, 540, second, 'work'),
    carry([500], 540, second, 26),
    loop(540, 660, second),
    line(660, second, 700, second, 'work'),

    text(160, first + 40, 'persevere', { anchor: 'middle' }),
    text(330, second - 8, 'pivot: a new course,', { anchor: 'end' }),
    text(330, second + 11, 'grounded in what was learned', { cls: 'note', anchor: 'end' }),
    text(500, second + 40, 'persevere', { anchor: 'middle' }),

    timeAxis(20, 704, 458),
  ],
};
