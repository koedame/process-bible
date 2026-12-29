import { commit, gate, line, returnArc, span, text, timeAxis } from '../lib/draw.js';

const y = 180;
const [plan, context, requirements, design, evaluate, met] = [40, 120, 260, 400, 525, 642];

const activity = (from, to, first, second) => [
  commit(from, y),
  text((from + to) / 2, y - 34, first, { anchor: 'middle' }),
  text((from + to) / 2, y - 17, second, { anchor: 'middle' }),
];

export default {
  file: 'processes/human-centred-design-for-interactive-systems.svg',
  title: 'Human-centred design: planning, then four activities, with evaluation sending work back to any of the three earlier activities, until the design meets the user requirements',
  shows: ['time', 'gate'],
  height: 408,
  body: () => [
    text(20, 24, 'Evaluation can send the work back a short way or nearly to the start.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Lengths are not durations. The process may also start at a different point.', { cls: 'note' }),

    text((context + met) / 2, 82, 'users are involved throughout', { anchor: 'middle' }),
    span(context, met, 96),

    line(plan, y, met, y, 'work'),
    activity(plan, context, 'plan', 'the work'),
    activity(context, requirements, 'understand the', 'context of use'),
    activity(requirements, design, 'specify user', 'requirements'),
    activity(design, evaluate, 'produce design', 'solutions'),
    activity(evaluate, met, 'evaluate the', 'design'),

    gate(met, y - 24, 48),
    ['design meets', 'user', 'requirements'].map((words, i) => text(704, y + 40 + 17 * i, words, { anchor: 'end' })),

    returnArc(565, design, y + 8, -42, { optional: true }),
    returnArc(588, requirements, y + 8, -100, { optional: true }),
    returnArc(611, context, y + 8, -160, { optional: true }),
    text(482, y + 66, 'redo the design', { cls: 'on-loop', anchor: 'middle' }),
    text(414, y + 124, 'or from the requirements', { cls: 'on-loop', anchor: 'middle' }),
    text(366, y + 185, 'or from the context of use', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(20, 704, 384),
  ],
};
