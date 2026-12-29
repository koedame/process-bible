import { carry, event, line, span, text, timeAxis, timebox } from '../lib/draw.js';

const y = 214;
const phase = (x1, x2, name, note) => [
  timebox(x1, x2, 168, 92),
  text((x1 + x2) / 2, 190, name, { cls: 'strong', anchor: 'middle' }),
  text((x1 + x2) / 2, 248, note, { cls: 'note', anchor: 'middle' }),
];

export default {
  file: 'processes/design-docs.svg',
  title: 'A design document is drafted, reviewed, then updated while the software is built and read again long afterwards',
  shows: ['time'],
  height: 372,
  body: () => [
    text(20, 24, 'The design is argued on paper while changing it is still cheap.', { cls: 'strong' }),
    text(20, 42, 'Schematic of the lifecycle Ubl describes. Widths are not durations.', { cls: 'note' }),

    text(560, 118, 'the system differs: amend the doc', { cls: 'on-loop', anchor: 'middle' }),
    carry([510], 680, y, 80),

    phase(20, 176, 'Draft', 'iterate fast'),
    phase(184, 340, 'Review', 'one or more rounds'),
    phase(348, 540, 'Implement', 'and iterate'),
    phase(548, 704, 'Maintain', 'and learn'),

    line(30, y, 694, y, 'work'),
    [60, 100, 140].map((x) => event(x, y)),
    [230, 300].map((x) => event(x, y)),
    event(510, y),
    event(680, y),

    span(30, 340, 288),
    text(185, 308, 'before the main coding', { cls: 'note', anchor: 'middle' }),
    span(348, 694, 288),
    text(521, 308, 'code exists', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 340, 'time'),
  ],
};
