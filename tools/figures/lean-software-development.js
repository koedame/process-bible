import { delayArc, event, heldItems, line, reject, release, text, timeAxis } from '../lib/draw.js';

const start = 140;
const work = 54;
const typicalEnd = start + work * 10;
const leanEnd = start + work / 0.55;
const typicalY = 190;
const leanY = 354;

const waiting = (to, y) => `<rect class="wait-fill" x="${start}" y="${y - 9}" width="${Math.round(to - start)}" height="18"/>`;
const working = (x, width, y) => line(x, y, x + width, y, 'work');

const stages = [
  [start, 'design'],
  [start + 154, 'develop'],
  [start + 336, 'test'],
  [typicalEnd - work / 4, 'deploy'],
];

export default {
  file: 'processes/lean-software-development.svg',
  title: 'Lean Software Development: the same hands-on work with a long wait and with a short one',
  shows: ['time', 'feedback-delay', 'wip-limit'],
  height: 460,
  body: () => [
    text(20, 24, 'At 10% flow efficiency, work waits nine times its length; above 50%, less than once.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Flow efficiency (working time ÷ total time): figures from a 2019 essay, not measured here.', { cls: 'note' }),

    text(20, 84, 'Typical software process: about 10% flow efficiency', { cls: 'strong' }),
    delayArc(start, typicalEnd, typicalY - 14, 56),
    text((start + typicalEnd) / 2, 111, 'from request to release, before customers can respond', { cls: 'on-loop', anchor: 'middle' }),
    heldItems(30, typicalY - 6, 5, { width: 56 }),
    text(20, typicalY + 34, 'backlog of', { cls: 'note' }),
    text(20, typicalY + 50, 'requests', { cls: 'note' }),
    waiting(typicalEnd, typicalY),
    stages.map(([x]) => working(x, work / 4, typicalY)),
    stages.map(([x, name]) => text(x + work / 8, typicalY + 28, name, { cls: 'on-work', anchor: 'middle' })),
    text(start + 255, typicalY + 28, 'waiting', { cls: 'on-wait', anchor: 'middle' }),
    event(start, typicalY),
    release(typicalEnd, typicalY, 30),

    text(20, 268, 'Lean: should be over 50% flow efficiency', { cls: 'strong' }),
    delayArc(start, leanEnd, leanY - 14, 34),
    text(leanEnd + 10, leanY - 36, 'released sooner, so customers can respond sooner', { cls: 'on-loop' }),
    heldItems(30, leanY - 6, 2, { width: 56 }),
    text(20, leanY + 34, 'small buffer', { cls: 'note' }),
    waiting(leanEnd, leanY),
    working(start, work, leanY),
    event(start, leanY),
    release(leanEnd, leanY, 30),
    reject(start - 16, leanY + 44),
    line(start - 16, leanY + 8, start - 16, leanY + 38, 'ghost'),
    text(start, leanY + 49, 'no capacity: the request is refused at once', { cls: 'note' }),
    text(leanEnd + 24, leanY + 5, 'the team accepts work only as fast as it finishes it', { cls: 'on-wait' }),

    timeAxis(start, 704, 434, 'time from request'),
  ],
};
