import { delayArc, event, gate, line, span, text, timeAxis } from '../lib/draw.js';

const once = 124;
const y = 266;
const [start, end] = [40, 700];
const phases = [
  ['Initialization', 40, 130],
  ['Ideation', 130, 250],
  ['Inception', 250, 400],
  ['Construction', 400, 590],
  ['Operation', 590, 700],
];
const stops = [190, 250, 300, 350, 400, 460, 590, 645, 700];
const passing = [525];
const approvals = [130, ...stops];

export default {
  file: 'processes/ai-driven-development-lifecycle.svg',
  title: 'AI-Driven Development Lifecycle: agents do each stage and from ideation on a person approves after it, so the wait for judgment is one stage long',
  shows: ['time', 'gate', 'feedback-delay'],
  height: 410,
  body: () => [
    text(20, 24, 'A person judges after each stage, not once at the end.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The stages drawn and their lengths are invented. A thick bar is an approval.', { cls: 'note' }),

    text(20, 76, 'Judged once at the end (for comparison)', { cls: 'strong' }),
    line(start, once, end - 8, once, 'work'),
    delayArc(start, end - 4, once - 6, 26),
    gate(end, once - 12, 24),
    event(start, once),

    text(20, 170, 'AI-DLC', { cls: 'strong' }),
    stops.map((x, i) => delayArc(approvals[i], x - 4, y - 8, 30)),
    line(start, y, end, y, 'work'),
    stops.map((x) => gate(x, y - 14, 28)),
    passing.map((x) => line(x, y - 14, x, y + 14, 'ghost')),
    event(start, y),
    text(passing[0], y + 34, 'may pass unstopped', { cls: 'note', anchor: 'middle' }),

    phases.map(([name, from, to]) => [span(from + 3, to - 3, 334), text((from + to) / 2, 358, name, { cls: 'note', anchor: 'middle' })]),

    timeAxis(20, 704, 386),
  ],
};
