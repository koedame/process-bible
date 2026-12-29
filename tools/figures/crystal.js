import { carry, commit, delayArc, event, handoff, line, release, span, text, timeAxis } from '../lib/draw.js';

// Upper panel: the project scale. Lower panel: the cycles of a small team on one time axis.
const columns = [['1–6', 'Clear'], ['to 20', 'Yellow'], ['to 40', 'Orange'], ['to 100', 'Red']];
const rows = [['Life', 'L'], ['Essential money', 'E'], ['Discretionary money', 'D'], ['Comfort', 'C']];
const sizes = [6, 20, 40, 100];
const left = 200;
const width = 110;
const top = 106;
const height = 30;

const y = 470;
const start = 40;
const week = 70;
const end = start + week * 8;
const middle = start + week * 4;
const next = 646;

export default {
  file: 'processes/crystal.svg',
  title: 'Crystal: a scale of project size and criticality, and the cycles of a small team on a time axis',
  shows: ['time', 'feedback-delay'],
  height: 600,
  body: () => [
    text(20, 24, 'Pick the method by people and by what a defect can cost. Then run it in short cycles.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Above: height is what a defect can lose. Below: time runs left to right.', { cls: 'note' }),

    text(20, 72, 'A defect can lose', { cls: 'note' }),
    columns.map(([people, color], i) => [
      text(left + width * i + width / 2, 72, color, { cls: 'strong', anchor: 'middle' }),
      text(left + width * i + width / 2, 91, `${people} people`, { cls: 'note', anchor: 'middle' }),
    ]),
    [0, 1, 2, 3, 4].map((i) => line(left, top + height * i, left + width * 4, top + height * i, 'axis')),
    [0, 1, 2, 3, 4].map((i) => line(left + width * i, top, left + width * i, top + height * 4, 'axis')),
    rows.map(([name, letter], r) => [
      text(left - 12, top + height * r + 20, name, { anchor: 'end' }),
      sizes.map((size, c) => text(left + width * c + width / 2, top + height * r + 20, `${letter}${size}`, { cls: r === 0 ? 'note' : '', anchor: 'middle' })),
    ]),
    handoff(left + width * 4 + 26, top + height * 4, left + width * 4 + 26, top),
    text(20, 91, 'higher rows: more ceremony', { cls: 'note' }),
    handoff(left, top + height * 4 + 18, left + width * 4, top + height * 4 + 18),
    text(left + width * 2, top + height * 4 + 38, 'more people: more methodology weight', { cls: 'note', anchor: 'middle' }),
    text(20, top + height * 4 + 56, 'A 2002 review: the family did not then cover the Life row.', { cls: 'note' }),

    text(20, 334, 'A small co-located team (Crystal Clear)', { cls: 'strong' }),
    line(start, y, 700, y, 'work'),
    delayArc(start, end, y - 9, 90),
    text((start + end) / 2, 360, 'one delivery to users: every month or two', { cls: 'on-loop strong', anchor: 'middle' }),
    delayArc(start, middle, y - 9, 34),
    delayArc(middle, end, y - 9, 34),
    text((start + middle) / 2, 453, 'reflection, monthly', { cls: 'on-loop', anchor: 'middle' }),
    text((middle + end) / 2, 453, 'reflection, monthly', { cls: 'on-loop', anchor: 'middle' }),
    Array.from({ length: 16 }, (_, i) => commit(start + 24 + 34 * i, y)),
    [start, middle, end].map((x) => event(x, y)),
    release(end, y - 8, 52),
    text(end + 18, 424, 'release', { cls: 'on-done' }),

    [start + week * 2.5, start + week * 6].map((x) => [
      line(x, y - 9, x, y + 9, 'measure'),
      text(x, y + 27, 'user viewing (2002)', { cls: 'note', anchor: 'middle' }),
    ]),
    text(middle, y + 27, 'workshop', { cls: 'note', anchor: 'middle' }),

    carry([end + 10], next, y, 34),
    text(704, y + 27, 'lessons go forward', { cls: 'on-loop', anchor: 'end' }),

    text(start, y + 52, 'Small dots: integration, at least twice a week.', { cls: 'on-work' }),
    text(start, y + 72, 'A check in the slides: does an expert user answer in less than three days?', { cls: 'note' }),
    span(start, end, 566),
    text(end + 8, 570, 'about 2 months', { cls: 'note' }),
    timeAxis(20, 704, 578),
  ],
};
