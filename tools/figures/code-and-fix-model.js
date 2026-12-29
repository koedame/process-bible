import { delayArc, event, line, reject, returnArc, span, text, timeAxis, timebox } from '../lib/draw.js';

const y = 220;
const start = 40;
const fixes = [[150, 202], [210, 262], [270, 322], [330, 450], [458, 578]];
const judged = 600;

export default {
  file: 'processes/code-and-fix-model.svg',
  title: 'Code-and-fix: code first, later fixes that are very expensive, and possible rejection or redevelopment',
  shows: ['time', 'feedback-delay'],
  height: 394,
  body: () => [
    text(20, 24, 'Code comes first, and after a number of fixes, more fixes cost a lot.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Widths are not measured, and the source does not say when users judge.', { cls: 'note' }),

    timebox(start, 140, y - 22, 44),
    fixes.map(([a, b]) => timebox(a, b, y - 22, 44)),
    line(start, y, judged, y, 'work'),
    event(start, y),
    event(judged, y),

    text((start + 140) / 2, y - 30, 'write code', { anchor: 'middle' }),
    fixes.map(([a, b]) => text((a + b) / 2, y - 30, 'fix', { anchor: 'middle' })),

    delayArc(start, judged, y - 52, 84),
    text(320, 80, 'first code to the judgement of fit', { cls: 'on-loop', anchor: 'middle' }),
    text(judged + 12, y - 12, 'users judge', { cls: 'note' }),
    text(judged + 12, y + 5, 'the fit', { cls: 'note' }),

    returnArc(judged, start, y + 30, -62, { optional: true }),
    text(320, 330, 'a poor fit: expensively redeveloped', { cls: 'on-loop', anchor: 'middle' }),

    line(judged + 6, y + 6, 646, y + 40, 'ghost'),
    reject(650, y + 43),
    text(650, y + 64, 'or rejected outright', { cls: 'note', anchor: 'middle' }),

    span(fixes[0][0], fixes[0][1], 252),
    span(fixes[3][0], fixes[4][1], 252),
    text((fixes[0][0] + fixes[0][1]) / 2, 270, 'early fix', { cls: 'note', anchor: 'middle' }),
    text((fixes[3][0] + fixes[4][1]) / 2, 270, 'late fixes: very expensive', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 360),
  ],
};
