import { event, handoff, line, returnArc, text, timeAxis } from '../lib/draw.js';

const steps = [
  { x: 190, does: 'looks it up', front: 'web page' },
  { x: 325, does: 'applies', front: 'online form', back: 'records check' },
  { x: 460, does: 'asks why', front: 'phone line', back: 'case officer' },
  { x: 595, does: 'gets answer', front: 'letter', back: 'print and post' },
];
const [customer, front, visibility, back] = [96, 164, 196, 240];

const column = ({ x, does, front: channel, back: work }) => [
  text(x, customer - 14, does, { anchor: 'middle' }),
  event(x, customer),
  handoff(x, customer + 8, x, front - 22),
  text(x, front - 6, channel, { cls: 'on-work', anchor: 'middle' }),
  work ? [handoff(x, front + 2, x, back - 18), text(x, back, work, { anchor: 'middle' })] : [],
];

const activity = (x1, x2, name) => [line(x1, 342, x2, 342, 'work'), event(x1, 342), text((x1 + x2) / 2, 328, name, { anchor: 'middle' })];

export default {
  file: 'processes/service-design.svg',
  title: 'Service Design: one customer task across front stage and back stage, and four core activities of a project with ways back',
  shows: ['time', 'handoff'],
  height: 492,
  body: () => [
    text(20, 24, 'What is designed reaches below the line the customer cannot see past.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The permit example and its steps are invented.', { cls: 'note' }),

    text(20, customer + 4, 'customer', { cls: 'note' }),
    text(20, front - 6, 'front stage', { cls: 'note' }),
    text(20, back, 'back stage', { cls: 'note' }),
    line(20, visibility, 700, visibility, 'ghost'),
    text(20, visibility + 17, 'line of visibility', { cls: 'note' }),
    steps.map(column),

    text(20, 292, 'The project: four core activities, not one straight pass', { cls: 'strong' }),
    activity(30, 160, 'research'),
    activity(178, 308, 'ideation'),
    activity(326, 456, 'prototyping'),
    activity(560, 690, 'implementation'),
    handoff(466, 342, 548, 342),
    text(508, 368, 'hand-over', { anchor: 'middle' }),
    text(508, 385, 'if designers are outside', { cls: 'note', anchor: 'middle' }),

    returnArc(225, 130, 346, -24, { optional: true }),
    returnArc(375, 280, 346, -24, { optional: true }),
    returnArc(430, 60, 346, -55, { optional: true }),
    text(245, 428, 'dashed: going back to earlier work (possible returns)', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 460),
  ],
};
