import { carry, delayArc, event, line, span, text, timeAxis, timebox } from '../lib/draw.js';

const y = 250;
const set = 90;
const grade = 500;
const checks = [193, 295, 398];
const next = 580;

export default {
  file: 'processes/okr.svg',
  title: 'OKR: objectives set at the start of a quarter, checked during it and graded at its end',
  shows: ['time', 'feedback-delay'],
  height: 400,
  body: () => [
    text(20, 24, 'Grades arrive a quarter after the objectives were set.', { cls: 'strong' }),
    text(20, 44, 'Schematic. An arc runs from where something is planned to where it is judged.', { cls: 'note' }),

    timebox(set, grade + 20, 68, 248),
    timebox(grade + 24, 704, 68, 248),
    text(set + 8, 86, 'one quarter', { cls: 'note' }),
    text(grade + 90, 86, 'next quarter', { cls: 'note' }),

    line(set, y, 696, y, 'work'),

    delayArc(set, grade, y - 8, 100),
    text(295, 118, 'graded at the end of the quarter', { cls: 'on-loop strong', anchor: 'middle' }),

    [set, ...checks].map((x, i) => delayArc(x, [...checks, grade][i], y - 8, 26)),
    text(295, 196, 'check-ins during the quarter', { cls: 'on-loop', anchor: 'middle' }),

    [set, ...checks, grade, next, 660].map((x) => event(x, y)),
    text(set + 8, y + 26, 'set objectives', { cls: 'note' }),
    text(set + 8, y + 43, 'and key results', { cls: 'note' }),
    text(grade + 12, y + 26, 'grade 0.0 to 1.0', { cls: 'note', anchor: 'end' }),
    text(next + 20, y + 26, 'set again', { cls: 'note', anchor: 'middle' }),

    carry([grade], next, y, 72),
    text(next + 14, 160, 'what grades', { cls: 'on-loop' }),
    text(next + 14, 177, 'teach', { cls: 'on-loop' }),

    span(set, grade, 328),
    text(295, 352, 'typically three months', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 372),
  ],
};
