import { line, gate, handoff, release, text, timeAxis } from '../lib/draw.js';

const label = (x, y, content, cls = '') => text(x, y, content, { cls, anchor: 'middle' });
const lane = (y, name) => [text(20, y + 4, name), line(150, y, 696, y, 'ghost')];

export default {
  file: 'processes/itil.svg',
  title: 'An incident that recurs becomes a problem, its fix passes a change authority before release, and an emergency change may go around that gate',
  shows: ['time', 'handoff', 'gate'],
  height: 430,
  body: () => [
    text(20, 22, 'A repeated failure is handed on until a fix is authorized', { cls: 'strong' }),
    text(20, 40, 'and released, with a way back.', { cls: 'strong' }),
    text(20, 57, 'Schematic, not to scale. It follows the change and incident terms of a UK government guide.', { cls: 'note' }),

    lane(110, 'Incident'),
    lane(196, 'Problem'),
    lane(302, 'Change'),

    line(160, 110, 240, 110, 'work'),
    text(160, 92, 'not fixed at once, or likely to recur', { cls: 'note' }),
    handoff(240, 110, 270, 190),
    text(264, 146, 'becomes a problem', { cls: 'note' }),
    line(272, 196, 360, 196, 'work'),
    text(272, 218, 'find the cause', { cls: 'note' }),
    handoff(360, 196, 390, 296),
    line(392, 302, 476, 302, 'work'),
    text(210, 290, 'plan and back-out plan', { cls: 'note' }),
    gate(482, 278, 48),
    label(482, 268, 'change authority', 'note'),
    line(488, 302, 580, 302, 'work'),
    release(580, 302),
    text(556, 268, 'change window', { cls: 'note' }),

    line(392, 302, 440, 360, 'wait'),
    line(440, 360, 612, 360, 'wait'),
    handoff(612, 360, 644, 308),
    line(580, 302, 680, 302, 'done'),
    label(490, 380, 'emergency: may skip the gate, tell those affected', 'note'),

    timeAxis(150, 696, 406, 'time'),
  ],
};
