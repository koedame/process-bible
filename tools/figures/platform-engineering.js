import { line, release, handoff, heldItems, span, text, timeAxis } from '../lib/draw.js';

const label = (x, y, content, cls = '') => text(x, y, content, { cls, anchor: 'middle' });
const lane = (y, name) => [text(20, y + 4, name), line(128, y, 696, y, 'ghost')];

const ask = 240;

export default {
  file: 'processes/platform-engineering.svg',
  title: 'A request that waits in another team\'s backlog, compared with the same need met by self-service from a platform that learns from its users',
  shows: ['time', 'handoff', 'feedback-delay'],
  height: 484,
  body: () => [
    text(20, 22, 'A platform turns a request that waits on another team', { cls: 'strong' }),
    text(20, 40, 'into something a team does itself.', { cls: 'strong' }),
    text(20, 57, 'Schematic, not to scale. The bars show order and waiting, not measured durations.', { cls: 'note' }),

    text(20, 78, 'Request to another team', { cls: 'strong' }),
    lane(108, 'Product team'),
    lane(176, 'Infrastructure'),
    line(128, 108, ask, 108, 'work'),
    handoff(ask, 108, ask + 40, 171),
    heldItems(ask + 48, 160, 3),
    text(ask + 24, 133, 'ticket', { cls: 'note' }),
    line(ask, 108, 540, 108, 'wait'),
    label(400, 98, 'waits in another backlog', 'on-wait'),
    line(470, 176, 530, 176, 'work'),
    handoff(530, 176, 540, 113),
    line(540, 108, 620, 108, 'work'),
    release(620, 108),

    text(20, 224, 'Self-service from a platform', { cls: 'strong' }),
    lane(264, 'Product team'),
    lane(374, 'Platform team'),
    line(128, 264, 620, 264, 'work'),
    [300, 430, 620].map((x) => release(x, 264)),
    handoff(196, 369, ask, 269),
    text(236, 300, 'self-service: no ticket', { cls: 'on-done' }),
    line(128, 374, 690, 374, 'done'),
    label(220, 397, 'builds and runs shared capabilities', 'note'),
    handoff(400, 264, 450, 369),
    text(366, 342, 'feedback', { cls: 'note' }),
    handoff(540, 374, 570, 269),
    text(566, 322, 'improvement', { cls: 'note' }),
    span(400, 540, 412),
    label(470, 432, 'time to act on feedback', 'note'),

    timeAxis(128, 696, 456, 'time'),
  ],
};
