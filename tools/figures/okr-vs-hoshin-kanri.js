import { arrowHead, delayArc, event, line, text, timeAxis } from '../lib/draw.js';

const [start, end] = [176, 680];
const month = (m) => start + ((end - start) / 12) * m;
const [okrY, hoshinY] = [224, 448];

const hand = (x, from, to) => [line(x, from, x, to, 'measure'), arrowHead(x, to, to > from ? Math.PI / 2 : -Math.PI / 2, 'ink-fill')];
const levels = (y) => [
  text(20, y - 44, 'organization', { cls: 'note' }),
  text(20, y + 5, 'team', { cls: 'note' }),
  line(108, y - 48, 160, y - 48, 'axis'),
  line(108, y, start, y, 'axis'),
];
const quarters = [0, 3, 6, 9];

export default {
  file: 'compare/okr-vs-hoshin-kanri.svg',
  title: 'OKR and Hoshin Kanri over the same year: OKR grades each quarter, Hoshin Kanri agrees plans both ways before the year, reviews monthly and reviews the year at its end',
  shows: ['time', 'feedback-delay', 'handoff'],
  height: 540,
  body: () => [
    text(20, 24, 'The same year. OKR grades a goal after a quarter; Hoshin Kanri judges it after a year.', { cls: 'strong' }),
    text(20, 44, 'Schematic, with a quarter as the OKR cycle. An arc runs from setting a goal to judging it.', { cls: 'note' }),

    text(20, 84, 'OKR', { cls: 'strong' }),
    levels(okrY),
    hand(134, okrY - 6, okrY - 42),
    text(20, okrY + 30, 'publish, and connect', { cls: 'note' }),
    text(20, okrY + 47, 'to an objective above', { cls: 'note' }),
    line(start, okrY, end, okrY, 'work'),
    delayArc(start, end, okrY - 8, 122, {}),
    text(month(6), 84, 'Google also sets annual objectives', { cls: 'on-loop', anchor: 'middle' }),
    quarters.map((m) => delayArc(month(m), month(m + 3), okrY - 8, 52)),
    [3, 6, 9].map((m) => text(month(m), okrY + 30, 'grade', { cls: 'on-loop', anchor: 'middle' })),
    text(month(12), okrY + 30, 'grade', { cls: 'on-loop', anchor: 'end' }),
    [0, 3, 6, 9, 12].map((m) => event(month(m), okrY)),
    text(month(1.5), okrY + 30, 'check-ins', { cls: 'note', anchor: 'middle' }),
    [1, 2].map((m) => event(month(m), okrY)),

    text(20, 308, 'Hoshin Kanri', { cls: 'strong' }),
    levels(hoshinY),
    hand(118, hoshinY - 42, hoshinY - 6),
    hand(134, hoshinY - 6, hoshinY - 42),
    hand(150, hoshinY - 42, hoshinY - 6),
    text(20, hoshinY + 30, 'catchball: plans go', { cls: 'note' }),
    text(20, hoshinY + 47, 'down and back up', { cls: 'note' }),
    line(start, hoshinY, end, hoshinY, 'work'),
    delayArc(start, end, hoshinY - 8, 112),
    text(month(6), 310, 'annual review: what was learned picks next year’s objectives', { cls: 'on-loop', anchor: 'middle' }),
    Array.from({ length: 12 }, (_, m) => delayArc(month(m), month(m + 1), hoshinY - 8, 20)),
    Array.from({ length: 13 }, (_, m) => event(month(m), hoshinY)),
    text(month(6), hoshinY + 30, 'progress reviewed at least monthly', { cls: 'note', anchor: 'middle' }),

    timeAxis(start, 704, 512, ''),
    [0, 3, 6, 9, 12].map((m) => text(month(m), 529, m ? `month ${m}` : 'year starts', { cls: 'note', anchor: m === 12 ? 'end' : 'middle' })),
  ],
};
