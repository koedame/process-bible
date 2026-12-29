import { arrowHead, delayArc, event, line, path, reject, returnArc, span, text, timeAxis } from '../lib/draw.js';

const current = 270;
const target = 200;
const reached = 214;
const [start, causes, act, check, next] = [60, 210, 350, 540, 640];

const jumped = 116;

export default {
  file: 'processes/a3-problem-solving.svg',
  title: 'A3 problem solving: the current state is measured and causes are found before anything is changed, so the check has a before to compare with',
  shows: ['time', 'feedback-delay'],
  height: 450,
  body: () => [
    text(20, 24, 'Measure before changing, so that the check has something to compare with.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The values are invented. In the lower track, higher means better.', { cls: 'note' }),

    text(20, 80, 'An answer in search of a problem', { cls: 'strong' }),
    line(start, jumped, check, jumped, 'work'),
    event(start, jumped),
    text(start, jumped + 22, 'solution chosen', { cls: 'note' }),
    reject(check, jumped, 7),
    text(check + 16, jumped + 5, 'no before to compare', { cls: 'on-urgent' }),

    text(20, 166, 'On one A3 sheet', { cls: 'strong' }),
    line(start, target, 690, target, 'ghost'),
    text(690, target - 8, 'goal', { cls: 'note', anchor: 'end' }),
    line(start, current, act, current, 'work'),
    path(`M${act} ${current}H400V245H450V${reached}H${next}`, 'work'),
    delayArc(start, check, current - 8, 42, { endY: reached - 8 }),
    text(360, 166, 'checked on the same measure', { cls: 'on-loop', anchor: 'middle' }),
    event(start, current),
    event(causes, current),
    event(check, reached),
    returnArc(causes + 100, causes + 16, current - 8, 22, { optional: true }),
    text(causes + 58, current - 34, 'drafts revised', { cls: 'note', anchor: 'middle' }),
    text(start, current + 22, 'current state', { cls: 'note' }),
    text(start, current + 38, 'and goal', { cls: 'note' }),
    text(causes, current + 22, 'root causes', { cls: 'note' }),
    text(402, current + 22, 'countermeasures', { cls: 'note', anchor: 'middle' }),
    text(check, reached + 24, 'check', { cls: 'note', anchor: 'middle' }),
    arrowHead(690, reached, 0, 'ink-fill'),
    line(next, reached, 684, reached, 'measure'),
    text(696, reached + 40, 'follow up', { cls: 'note', anchor: 'end' }),
    text(696, reached + 56, 'on the rest', { cls: 'note', anchor: 'end' }),

    span(start, act, 344),
    text((start + act) / 2, 368, 'plan: left side of the sheet', { cls: 'note', anchor: 'middle' }),
    span(act + 8, 696, 344),
    text((act + 704) / 2, 368, 'do, check, act: right side', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 408),
  ],
};
