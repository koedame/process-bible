import { arrowHead, line, path, polygon, text, timeAxis } from '../lib/draw.js';

const block = (x, y, width, cls) => polygon([[x, y - 11], [x + width, y - 11], [x + width, y + 11], [x, y + 11]], cls);
const task = (x, y, core, safety) => [block(x, y, core, 'done-fill'), block(x + core + 1, y, safety, 'wait-fill')];

const before = 100;
const side = 210;
const main = 270;

export default {
  file: 'processes/critical-chain-project-management.svg',
  title: 'Critical Chain: safety time moves out of each task into a project buffer and a feeding buffer',
  shows: ['time', 'branch-merge'],
  height: 372,
  body: () => [
    text(20, 24, 'Safety time leaves the tasks and is kept where it protects the end date.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Lengths are invented; green is work, the paler part is safety time.', { cls: 'note' }),

    text(40, 76, 'Each task carries its own safety', { cls: 'strong' }),
    [0, 1, 2].map((i) => task(40 + i * 204, before, 110, 90)),

    text(40, 150, 'Critical chain with shared buffers', { cls: 'strong' }),
    [0, 1, 2].map((i) => block(40 + i * 112, main, 110, 'done-fill')),
    block(376, main, 136, 'wait-fill'),
    text(444, main + 32, 'project buffer', { cls: 'note', anchor: 'middle' }),
    text(96, main + 32, 'task', { cls: 'note', anchor: 'middle' }),

    block(68, side, 110, 'done-fill'),
    block(179, side, 70, 'wait-fill'),
    text(123, side - 20, 'side chain', { cls: 'note', anchor: 'middle' }),
    text(214, side - 20, 'feeding buffer', { cls: 'note', anchor: 'middle' }),
    path(`M250 ${side}C266 ${side} 250 ${main - 13} 264 ${main - 13}`, 'work'),
    arrowHead(264, main - 12, 0.3, 'ink-fill'),

    line(512, main - 26, 512, main + 16, 'measure'),
    text(520, main - 16, 'end date', { cls: 'note' }),

    timeAxis(20, 704, 334),
  ],
};
