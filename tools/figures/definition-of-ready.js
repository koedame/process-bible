import { text, line, timeAxis, timebox, gate, event, heldItems } from '../lib/draw.js';

const start = 270;
const end = 590;
const top = 130;
const bottom = 270;

export default {
  file: 'processes/definition-of-ready.svg',
  title: 'Definition of Ready: an open question can be answered before the Sprint instead of stopping the item inside it',
  shows: ['time', 'gate'],
  height: 440,
  body: () => [
    text(20, 24, 'A readiness check can move the wait for an answer to before the work starts.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One possible case, not measured data.', { cls: 'note' }),

    timebox(start, end, 62, 322),
    text(start + 10, 80, 'Sprint', { cls: 'note' }),

    text(20, 100, 'No check'),
    line(start, top, 370, top, 'work'),
    event(370, top),
    text(370, top - 14, 'question found', { anchor: 'middle' }),
    line(370, top, 510, top, 'wait'),
    heldItems(425, top + 14, 1),
    text(440, top + 50, 'waits for an answer', { cls: 'on-wait', anchor: 'middle' }),
    line(510, top, 680, top, 'work'),
    event(680, top),
    text(700, top - 14, 'finishes late', { anchor: 'end' }),

    text(20, 204, 'With a Definition of Ready'),
    line(20, bottom, 90, bottom, 'work'),
    event(90, bottom),
    text(90, bottom - 14, 'question found', { anchor: 'middle' }),
    line(90, bottom, 222, bottom, 'wait'),
    heldItems(138, bottom + 14, 1),
    text(153, bottom + 50, 'waits for an answer', { cls: 'on-wait', anchor: 'middle' }),
    line(222, bottom, start, bottom, 'work'),
    gate(start, bottom - 34, 130),
    text(start + 10, bottom - 28, 'ready?'),
    line(start, bottom, 510, bottom, 'work'),
    event(510, bottom),
    text(510, bottom - 14, 'done', { cls: 'on-done', anchor: 'middle' }),

    heldItems(start - 58, 352, 2),
    text(start - 68, 364, 'no answer yet', { cls: 'on-wait', anchor: 'end' }),
    text(start + 12, 356, 'stays out of this Sprint', { cls: 'note' }),

    timeAxis(20, 704, 416),
  ],
};
