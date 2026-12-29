import { event, line, span, text, timeAxis, timebox } from '../lib/draw.js';

const start = 120;
const width = 144;
const periods = [0, 1, 2, 3];
const left = (i) => start + width * i;
const lane = 28;
const parts = ['part A', 'part B', 'part C'];

const piece = (part, period, redo = false) => ({ part, period, redo });

const panel = ({ top, title, note, pieces, firstWhole, firstWholeLabel }) => {
  const rows = parts.map((_, i) => top + 44 + lane * i);
  const bottom = rows[2] + 14;
  return [
    text(20, top, title, { cls: 'strong' }),
    text(700, top, note, { cls: 'note', anchor: 'end' }),
    periods.map((i) => timebox(left(i) + 2, left(i + 1) - 2, top + 10, bottom - top - 10)),
    parts.map((name, i) => text(20, rows[i] + 5, name)),
    pieces.map(({ part, period, redo }) => {
      const x = left(period) + 14;
      const end = left(period + 1) - 14;
      const y = rows[part];
      return [
        line(x, y, end, y, redo ? 'loop' : 'work'),
        event(end, y),
        text(x, y - 6, redo ? 'redo' : 'build', { cls: redo ? 'on-loop' : 'on-work' }),
      ];
    }),
    span(start, left(firstWhole), bottom + 14),
    text(left(firstWhole) + 10, bottom + 18, firstWholeLabel, { cls: 'note' }),
  ];
};

export default {
  file: 'processes/iterative-and-incremental-development.svg',
  title: 'Incremental adds parts, iterative redoes them, and a blend does both: three schematic schedules on one time axis',
  shows: ['time'],
  height: 594,
  body: () => [
    text(20, 24, 'Count the dots on a row: how many times that part is looked at.', { cls: 'strong' }),
    text(20, 44, 'Schematic. A line shows which part is worked on in a period, not how much effort.', { cls: 'note' }),

    panel({
      top: 82,
      title: 'Incremental: add one part at a time',
      note: 'each part is looked at once',
      pieces: [piece(0, 0), piece(1, 1), piece(2, 2)],
      firstWhole: 3,
      firstWholeLabel: 'all parts first exist',
    }),
    panel({
      top: 246,
      title: 'Iterative: redo the same whole',
      note: 'each part is looked at three times',
      pieces: [0, 1, 2].flatMap((period) => parts.map((_, part) => piece(part, period, period > 0))),
      firstWhole: 1,
      firstWholeLabel: 'all parts first exist, still rough',
    }),
    panel({
      top: 410,
      title: 'Both: add a part, and redo the one before',
      note: 'each part is looked at twice',
      pieces: [piece(0, 0), piece(0, 1, true), piece(1, 1), piece(1, 2, true), piece(2, 2), piece(2, 3, true)],
      firstWhole: 3,
      firstWholeLabel: 'all parts first exist',
    }),

    timeAxis(start, 704, 570),
  ],
};
