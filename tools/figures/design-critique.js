import { delayArc, event, gate, handoff, line, text, timeAxis } from '../lib/draw.js';

const often = 152;
const peers = 224;
const once = 368;
const sessions = [260, 410, 560];

export default {
  file: 'processes/design-critique.svg',
  title: 'Design critique: feedback comes back several times while the design can still change, unlike a design review at the end',
  shows: ['time', 'feedback-delay', 'handoff', 'gate'],
  height: 448,
  body: () => [
    text(20, 24, 'Critique returns while the design can still change.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The same stretch of design work in both rows.', { cls: 'note' }),

    text(20, 84, 'Standalone critique, repeated', { cls: 'strong' }),
    text(20, often + 4, 'designer'),
    text(20, peers + 4, 'colleagues'),
    line(120, often, 660, often, 'work'),
    line(120, peers, 660, peers, 'ghost'),
    [120, ...sessions.slice(0, -1)].map((from, i) => delayArc(from, sessions[i], often - 8, 34)),
    sessions.map((x) => [
      handoff(x - 22, often + 8, x - 7, peers - 8),
      event(x, peers),
      text(x, peers + 24, 'crit', { anchor: 'middle' }),
      handoff(x + 7, peers - 8, x + 22, often + 8),
    ]),
    text(sessions[0] - 28, often + 40, 'shows work', { cls: 'note', anchor: 'end' }),
    text(sessions[0] + 30, often + 40, 'feedback', { cls: 'note' }),
    text(120, 272, 'Sole purpose: to improve the work.', { cls: 'note' }),

    text(20, 304, 'Design review, held at the end', { cls: 'strong' }),
    text(20, once + 4, 'designer'),
    line(120, once, 660, once, 'work'),
    delayArc(120, 596, once - 8, 40),
    gate(606, once - 18, 36),
    text(606, once + 36, 'approve and move on', { cls: 'note', anchor: 'middle' }),

    timeAxis(120, 704, 424),
  ],
};
