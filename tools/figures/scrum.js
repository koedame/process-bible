import { carry, delayArc, event, heldItems, line, release, span, text, timeAxis, timebox } from '../lib/draw.js';

const y = 250;
const day = 40;
const planning = 100;
const dailies = Array.from({ length: 8 }, (_, i) => planning + day * (i + 1));
const review = planning + day * 9;
const retrospective = review + 32;
const boundary = 532;
const nextPlanning = 576;

export default {
  file: 'processes/scrum.svg',
  title: 'Scrum: from plan to judgement over a day and over a Sprint, on one time axis',
  shows: ['time', 'feedback-delay'],
  height: 476,
  body: () => [
    text(20, 24, 'The longer the arc, the longer work runs before someone judges it.', { cls: 'strong' }),
    text(20, 44, 'Schematic. An arc runs from where work is planned to where it is judged.', { cls: 'note' }),

    timebox(planning, boundary - 2, 72, 308),
    timebox(boundary + 2, 704, 72, 308),
    text(planning + 8, 90, 'Sprint', { cls: 'note' }),
    text(boundary + 12, 90, 'next Sprint,', { cls: 'note' }),
    text(boundary + 12, 107, 'starts at once', { cls: 'note' }),

    heldItems(16, y - 6, 4, { width: 44 }),
    text(14, y + 34, 'Product', { cls: 'note' }),
    text(14, y + 50, 'Backlog', { cls: 'note' }),
    line(70, y, 696, y, 'work'),

    delayArc(planning, review, y - 8, 122),
    text(280, 110, 'Sprint Review judges what was built', { cls: 'on-loop strong', anchor: 'middle' }),

    [planning, ...dailies].map((x, i) => delayArc(x, [...dailies, review][i], y - 8, 20)),
    ['Daily plan, judged', 'the next day'].map((words, i) => text(planning + 50, 195 + 16 * i, words, { cls: 'on-loop' })),

    [planning, ...dailies, review, retrospective].map((x) => event(x, y)),
    [0, 1, 2, 3].map((i) => event(nextPlanning + day * i, y)),
    text(planning - 6, y + 24, 'Sprint Planning', { cls: 'note' }),
    text(review - 6, y + 24, 'Review', { cls: 'note', anchor: 'middle' }),
    text(retrospective + 10, y + 42, 'Retrospective', { cls: 'note', anchor: 'end' }),
    text(704, y + 24, 'next Sprint Planning', { cls: 'note', anchor: 'end' }),

    delayArc(planning, retrospective, y + 30, -50, { endY: y + 48 }),
    text(296, 362, 'Sprint Retrospective judges how the team worked', { cls: 'on-loop strong', anchor: 'middle' }),

    carry([review, retrospective], nextPlanning, y, 34),
    text(boundary + 12, 162, 'what both learn', { cls: 'on-loop' }),
    text(boundary + 12, 179, 'goes into the', { cls: 'on-loop' }),
    text(boundary + 12, 196, 'next plan', { cls: 'on-loop' }),

    [planning + day * 6.5, planning + day * 7.5].map((x) => release(x, y, 60)),
    text(346, 156, 'done work can be', { cls: 'on-done', anchor: 'end' }),
    text(346, 173, 'released early', { cls: 'on-done', anchor: 'end' }),

    span(dailies[0], dailies[1], 398),
    text(dailies[1] + 10, 402, '1 working day', { cls: 'note' }),
    span(planning, boundary, 424),
    text(boundary + 10, 428, '1 Sprint: a month or less', { cls: 'note' }),

    timeAxis(20, 704, 448),
  ],
};
