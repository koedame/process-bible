import { commit, event, line, span, text, timeAxis, timebox } from '../lib/draw.js';

const steps = [[40, 150, 175], [150, 260, 160], [260, 370, 145], [370, 480, 130], [480, 590, 115]];
const eventStart = 60;
const day = 4.5;
const after = (days) => eventStart + 30 + days * day;

export default {
  file: 'processes/kaizen.svg',
  title: 'Kaizen: small changes that each become the new standard, and a kaizen event of a few days sometimes followed by checks at 30 and 90 days',
  shows: ['time'],
  height: 378,
  body: () => [
    text(20, 24, 'Improve a little, make it the standard, and check that it holds.', { cls: 'strong' }),
    text(20, 44, 'Schematic. In the upper track, higher means better performance.', { cls: 'note' }),
    text(20, 80, 'Daily improvement', { cls: 'strong' }),
    steps.map(([a, b, y], i) => [
      line(a, y, b, y, 'work'),
      i ? [line(a, y + 15, a, y, 'work'), commit(a, y)] : [],
    ]),
    text(205, 200, 'standardized', { cls: 'note', anchor: 'middle' }),
    text(155, 138, 'small change', { cls: 'note', anchor: 'middle' }),

    text(20, 238, 'Kaizen event', { cls: 'strong' }),
    timebox(eventStart, eventStart + 30, 262, 28),
    line(eventStart + 30, 276, after(90), 276, 'axis'),
    text(eventStart + 15, 312, '1 to 7 days', { cls: 'note', anchor: 'middle' }),
    [30, 90].map((d) => [event(after(d), 276), text(after(d), 312, `day ${d}, sometimes`, { cls: 'note', anchor: 'middle' })]),

    timeAxis(20, 704, 348),
  ],
};
