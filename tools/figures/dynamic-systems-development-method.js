import { event, gate, line, reject, release, returnArc, text, timeAxis, timebox } from '../lib/draw.js';

const y = 172;
const phase = (from, to) => timebox(from, to, y - 34, 68);
const boxes = (from, count, width) => Array.from({ length: count }, (_, i) => timebox(from + i * (width + 4), from + i * (width + 4) + width, y - 14, 28));
const end = 690;

const must = 408;
const should = 438;
const could = 468;
const start = 190;
const boxEnd = 560;

export default {
  file: 'processes/dynamic-systems-development-method.svg',
  title: 'DSDM: five phases as in a 1997 book, and one timebox where lower priorities are withdrawn to hold the end date',
  shows: ['time', 'gate'],
  height: 540,
  body: () => [
    text(20, 24, 'The end date holds. What gets delivered can shrink.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Widths are not durations.', { cls: 'note' }),

    text(20, 76, 'Five phases, as in a 1997 book', { cls: 'strong' }),
    text(20, 100, 'done once', { cls: 'note' }),
    text(246, 100, 'iterative and incremental, in timeboxes', { cls: 'note' }),

    phase(20, 126),
    phase(130, 236),
    phase(246, 386),
    phase(390, 570),
    phase(574, 704),
    boxes(254, 2, 60),
    boxes(398, 3, 52),
    boxes(582, 1, 112),

    text(26, 132, 'Feasibility', { cls: 'note' }),
    text(136, 132, 'Business study', { cls: 'note' }),
    text(252, 132, 'Functional model', { cls: 'note' }),
    text(396, 132, 'Design and build', { cls: 'note' }),
    text(580, 132, 'Implementation', { cls: 'note' }),
    line(20, y, end, y, 'work'),
    [20, 130, 246, 390, 574].map((x) => event(x, y)),
    release(end, y, 30),

    returnArc(end, 394, y + 8, -30, { optional: true }),
    returnArc(end, 250, y + 8, -72, { optional: true }),
    returnArc(end, 24, y + 8, -118, { optional: true }),
    text(490, 232, 'no time for technical issues', { cls: 'on-loop', anchor: 'middle' }),
    text(370, 276, 'some less-critical functions left out', { cls: 'on-loop', anchor: 'middle' }),
    text(357, 332, 'many requirements left out: the whole process may run again', { cls: 'on-loop', anchor: 'middle' }),

    text(20, 384, 'One timebox, short of time', { cls: 'strong' }),
    timebox(start, boxEnd, 392, 96),
    text(20, must + 5, 'Must have'),
    text(20, should + 5, 'Should have'),
    text(20, could + 5, 'Could have'),
    line(start, must, boxEnd - 22, must, 'work'),
    release(boxEnd - 22, must, 18),
    line(start, should, 420, should, 'ghost'),
    reject(428, should),
    line(start, could, 340, could, 'ghost'),
    reject(348, could),
    text(440, should + 5, 'withdrawn', { cls: 'note' }),
    text(360, could + 5, 'withdrawn', { cls: 'note' }),
    gate(boxEnd, 392, 96),
    text(boxEnd + 12, 408, 'planned end', { cls: 'note' }),
    text(boxEnd + 12, 425, 'does not move', { cls: 'note' }),

    timeAxis(20, 704, 510),
  ],
};
