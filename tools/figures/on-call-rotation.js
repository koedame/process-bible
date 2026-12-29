import { handoff, line, span, text, timeAxis, timebox } from '../lib/draw.js';

const left = 130;
const week = 70;
const weeks = 8;
const row = 20;
const x = (i) => left + i * week;

function rota(top, people) {
  const pairs = people.length / 2;
  const y = (person) => top + person * row;
  const primaryOf = (i) => (i % pairs) * 2;
  return [
    people.map((name, p) => text(left - 14, y(p) + 14, name, { anchor: 'end' })),
    Array.from({ length: weeks }, (_, i) => {
      const primary = primaryOf(i);
      return [
        timebox(x(i) + 2, x(i + 1) - 2, y(primary) + 1, row - 2),
        line(x(i) + 6, y(primary) + row / 2, x(i + 1) - 6, y(primary) + row / 2, 'work'),
        timebox(x(i) + 2, x(i + 1) - 2, y(primary + 1) + 1, row - 2),
        line(x(i) + 6, y(primary + 1) + row / 2, x(i + 1) - 6, y(primary + 1) + row / 2, 'ghost'),
        i < weeks - 1 ? handoff(x(i + 1), y(primary) + row / 2, x(i + 1), y(primaryOf(i + 1)) + row / 2) : [],
      ];
    }),
  ];
}

export default {
  file: 'processes/on-call-rotation.svg',
  title: 'On-call rotation: with eight people each is on shift one week in four, and with four people one week in two',
  shows: ['time', 'handoff'],
  height: 478,
  body: () => [
    text(20, 24, 'With eight people, each has three weeks off call between shifts.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Letters stand for people; all shifts are one week.', { cls: 'note' }),
    line(130, 62, 154, 62, 'work'),
    text(162, 67, 'primary, takes the pages', { cls: 'note' }),
    line(352, 62, 376, 62, 'ghost'),
    text(384, 67, 'secondary', { cls: 'note' }),

    text(20, 100, 'Eight people', { cls: 'strong' }),
    text(704, 100, 'one week in four on shift', { cls: 'note', anchor: 'end' }),
    rota(112, ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']),

    text(20, 312, 'Four people', { cls: 'strong' }),
    text(704, 312, 'one week in two, over the limit of a quarter', { cls: 'on-urgent', anchor: 'end' }),
    rota(324, ['A', 'B', 'C', 'D']),

    span(x(0), x(1), 418),
    text(x(0) + 35, 438, 'one week', { cls: 'note', anchor: 'middle' }),
    timeAxis(20, 704, 450),
  ],
};
