import { event, handoff, line, reject, text, timeAxis } from '../lib/draw.js';

const [first, second, reversal, reading, end] = [180, 290, 440, 640, 690];
const one = 130;
const two = 180;
const three = 230;
const wiki = 340;

export default {
  file: 'processes/architecture-decision-records.svg',
  title: 'Architecture decision records: a superseded record stays beside the one that replaces it, unlike a page edited in place',
  shows: ['time', 'relation'],
  height: 440,
  body: () => [
    text(20, 24, 'A reversed decision is marked, not erased, so a newcomer sees why.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The records, their number and the newcomer are invented.', { cls: 'note' }),

    text(20, 84, 'One record per decision', { cls: 'strong' }),
    text(20, one + 5, 'ADR 1'),
    text(20, two + 5, 'ADR 2'),
    text(20, three + 5, 'ADR 3'),
    line(first, one, reversal, one, 'work'),
    line(reversal, one, end, one, 'ghost'),
    line(second, two, end, two, 'work'),
    line(reversal, three, end, three, 'work'),
    [[first, one], [second, two], [reversal, three]].map(([x, y]) => event(x, y)),
    handoff(reversal, three - 8, reversal, one + 4),
    text(first + 12, one - 12, 'in force', { cls: 'note' }),
    text(reversal + 12, one - 12, 'superseded by ADR 3, still there', { cls: 'note' }),
    text(reversal + 12, three - 12, 'the new decision', { cls: 'note' }),
    [one, two, three].map((y) => event(reading, y)),
    text(700, three + 28, 'newcomer reads all three', { anchor: 'end' }),

    text(20, 304, 'One page edited in place', { cls: 'strong' }),
    line(first, wiki, reversal, wiki, 'work'),
    line(reversal, wiki, end, wiki, 'work'),
    event(first, wiki),
    reject(reversal, wiki, 7),
    event(reading, wiki),
    text(reversal, wiki + 28, 'old choice and reason overwritten', { anchor: 'middle' }),
    text(reading, wiki - 14, 'why this?', { anchor: 'middle' }),

    timeAxis(20, 704, 408, 'time in the project'),
  ],
};
