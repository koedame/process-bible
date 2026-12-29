import { line, gate, event, delayArc, reject, span, text, timeAxis } from '../lib/draw.js';

const label = (x, y, content, cls = '') => text(x, y, content, { cls, anchor: 'middle' });
const lane = (y, name) => [text(20, y + 4, name), line(160, y, 696, y, 'ghost')];

export default {
  file: 'processes/disaster-recovery-testing-and-game-days.svg',
  title: 'A flaw in a recovery step that waits for a real outage to be found, compared with the same flaw found in an approved drill and then fixed',
  shows: ['time', 'feedback-delay', 'gate'],
  height: 430,
  body: () => [
    text(20, 24, 'A drill moves the discovery of a broken recovery step to a day the team chose.', { cls: 'strong' }),
    text(20, 42, 'Schematic, not to scale. Positions show order, not measured durations.', { cls: 'note' }),

    text(20, 76, 'Waiting for a real outage', { cls: 'strong' }),
    lane(160, 'Service'),
    line(176, 160, 560, 160, 'wait'),
    event(176, 160),
    label(176, 184, 'flaw appears', 'note'),
    reject(560, 160, 8),
    label(560, 184, 'real outage', 'note'),
    delayArc(176, 556, 148, 44),
    label(368, 94, 'unseen until the outage', 'note'),

    text(20, 228, 'Running drills', { cls: 'strong' }),
    lane(296, 'Service'),
    line(176, 296, 300, 296, 'wait'),
    event(176, 296),
    label(176, 320, 'flaw appears', 'note'),
    gate(268, 274, 44),
    label(262, 264, 'plan approved', 'note'),
    reject(300, 296, 8),
    label(322, 340, 'drill breaks it', 'note'),
    line(308, 296, 416, 296, 'work'),
    event(416, 296),
    label(416, 320, 'fixed', 'note'),
    line(416, 296, 680, 296, 'done'),
    event(516, 296),
    label(516, 320, 'retested', 'note'),
    event(640, 296),
    label(640, 320, 'real outage', 'note'),
    span(300, 416, 360),
    label(358, 378, 'found on a chosen day, then fixed', 'note'),

    timeAxis(160, 696, 400, 'time'),
  ],
};
