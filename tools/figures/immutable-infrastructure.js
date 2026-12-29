import { event, gate, handoff, line, reject, text, timeAxis } from '../lib/draw.js';

export default {
  file: 'processes/immutable-infrastructure.svg',
  title: 'Immutable infrastructure: a change builds a new image and new instances replace the old ones',
  shows: ['time', 'handoff', 'gate'],
  height: 406,
  body: () => [
    text(20, 24, 'A change goes into a new image; running servers are replaced, not edited.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One release of a change. Data lives outside the servers.', { cls: 'note' }),

    text(20, 100, 'image'),
    text(20, 172, 'old servers'),
    text(20, 242, 'new servers'),
    text(20, 312, 'data'),

    line(150, 96, 230, 96, 'work'),
    line(230, 96, 330, 96, 'work'),
    event(230, 96),
    text(230, 80, 'build', { cls: 'note', anchor: 'middle' }),
    gate(330, 80, 32),
    text(330, 70, 'test', { cls: 'note', anchor: 'middle' }),
    handoff(344, 104, 386, 228),

    line(130, 168, 530, 168, 'work'),
    text(240, 156, 'serve traffic', { cls: 'note', anchor: 'middle' }),
    reject(540, 168, 7),
    text(556, 172, 'torn down', { cls: 'note' }),

    line(390, 238, 700, 238, 'done'),
    event(470, 238),
    text(470, 260, 'take over traffic', { cls: 'note', anchor: 'middle' }),

    line(130, 308, 700, 308, 'wait'),
    text(415, 334, 'kept and replicated apart from any server', { cls: 'note', anchor: 'middle' }),

    timeAxis(130, 704, 376),
  ],
};
