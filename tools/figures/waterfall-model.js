import { arrowHead, delayArc, gate, path, returnArc, text, timeAxis, timebox } from '../lib/draw.js';

const slot = 120;
const start = (i) => 20 + slot * i;
const mid = (i) => start(i) + slot / 2;

const names = ['Requirements', 'Design', 'Coding', 'Testing', 'Operations'];
const stages = (y) =>
  names.map((name, i) => [
    timebox(start(i) + 2, start(i) + slot - 2, y, 46),
    text(mid(i), y + 28, name, { cls: 'note', anchor: 'middle' }),
  ]);

const top = 138;
const lower = 360;
const version = mid(2) + 30;

export default {
  file: 'processes/waterfall-model.svg',
  title: 'Waterfall model: the one pass with its late, long way back, and the feedback and "build it twice" of the 1970 refinement',
  shows: ['time', 'feedback-delay', 'gate'],
  height: 548,
  body: () => [
    text(20, 24, 'In one pass, a design fault can stay hidden until testing, and the way back is long.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Stages are drawn equally long. Arrows pointing left mean work is done again.', { cls: 'note' }),

    text(20, 70, 'The one pass, with a gate between stages', { cls: 'strong' }),
    delayArc(mid(1), mid(3), top - 2, 42),
    text(mid(2), 86, 'a design fault waits until testing', { cls: 'on-loop', anchor: 'middle' }),
    stages(top),
    [1, 2, 3, 4].map((i) => gate(start(i), top, 46)),
    returnArc(mid(3), mid(1), top + 48, -52),
    text(mid(2), 262, 'the design, and the code built on it, are done again', { cls: 'on-loop strong', anchor: 'middle' }),

    text(20, 312, 'With the feedback and the “build it twice” step of the 1970 refinement', { cls: 'strong' }),
    stages(lower),
    [1, 2, 3, 4].map((i) => returnArc(mid(i), mid(i - 1), lower + 48, -14)),
    text(20, 332, 'Small arcs: rework is kept one stage back.', { cls: 'note' }),

    timebox(start(0) + 2, start(2) - 2, 448, 34),
    text(mid(0) + 60, 470, 'a first version, built early', { anchor: 'middle' }),
    path(`M${start(2) - 2} 465H${version}V418`, 'loop'),
    arrowHead(version, 412, -Math.PI / 2, 'loop-head'),
    text(version + 12, 455, 'what the first version teaches', { cls: 'on-loop' }),
    text(version + 12, 472, 'goes into the delivered one', { cls: 'on-loop' }),
    text(22, 502, 'e.g. a 10-month pilot in a 30-month project', { cls: 'note' }),

    timeAxis(20, 700, 524),
  ],
};
