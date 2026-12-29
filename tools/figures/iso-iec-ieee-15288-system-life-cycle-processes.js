import { commit, handoff, line, text, timeAxis } from '../lib/draw.js';

const levels = [
  { name: ['system'], from: 140, to: 280, y: 110 },
  { name: ['its element'], from: 310, to: 450, y: 190 },
  { name: ['element of', 'that element'], from: 480, to: 620, y: 270 },
];

export default {
  file: 'processes/iso-iec-ieee-15288-system-life-cycle-processes.svg',
  title: 'Concept and system definition repeating from a system to its element and to an element of that element, until it can be realized',
  shows: ['time', 'abstraction-level', 'handoff'],
  height: 360,
  body: () => [
    text(20, 24, 'The same definition work repeats one level down until an element can be realized.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One branch of three levels is an example. Processes can also run concurrently and iteratively.', { cls: 'note' }),

    levels.map(({ name, from, to, y }) => [
      name.map((part, i) => text(20, y + 4 + i * 17, part)),
      line(from, y, to, y, 'work'),
      commit(from, y),
      commit(to, y),
      text((from + to) / 2, y - 14, 'define it', { anchor: 'middle' }),
    ]),
    levels.slice(0, 2).map((level, i) => handoff(level.to + 4, level.y + 5, levels[i + 1].from - 5, levels[i + 1].y - 4)),
    text(304, 132, 'results feed', { cls: 'note' }),
    text(304, 149, 'the level below', { cls: 'note' }),

    text(630, 274, 'realize', { cls: 'on-done strong' }),

    timeAxis(20, 704, 336),
  ],
};
