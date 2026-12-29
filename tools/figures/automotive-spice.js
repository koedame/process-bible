import { line, text } from '../lib/draw.js';

const pairs = [
  [['SYS.2 system requirements', 2], ['SYS.5 system verification', 1]],
  [['SYS.3 system architecture', 1], ['SYS.4 system integration', 2]],
  [['SWE.1 software requirements', 2], ['SWE.6 software verification', 2]],
  [['SWE.2 software architecture', 1], ['SWE.5 components, integration', 1]],
  [['SWE.3 detailed design, code', 3], ['SWE.4 unit verification', 0]],
];
const beside = [
  ['MAN.3 project', 2],
  ['SUP.1 quality', 1],
  ['SUP.8 configuration', 3],
  ['SUP.9 problems', 2],
  ['SUP.10 changes', 1],
];
const top = 106;
const rowStep = 52;
const indent = 25;

export default {
  file: 'processes/automotive-spice.svg',
  title: 'Automotive SPICE: engineering processes paired by level of detail, support processes beside them, each with its own capability level',
  shows: ['abstraction-level'],
  height: 484,
  body: () => [
    text(20, 24, 'Each process gets its own level. The project as a whole gets none.', { cls: 'strong' }),
    text(20, 44, 'Schematic: levels 0 to 5 are made up. Lower rows are finer detail. No order of work is implied.', { cls: 'note' }),

    text(20, 76, 'specified', { cls: 'note' }),
    text(700, 76, 'verified against it', { cls: 'note', anchor: 'end' }),

    pairs.map(([[left, leftLevel], [right, rightLevel]], i) => {
      const y = top + rowStep * i;
      const from = 20 + indent * i;
      const to = 700 - indent * i;
      return [
        text(from, y, left),
        text(from, y + 18, `level ${leftLevel}`, { cls: 'note' }),
        text(to, y, right, { anchor: 'end' }),
        text(to, y + 18, `level ${rightLevel}`, { cls: 'note', anchor: 'end' }),
        line(from + 215, y - 5, to - 230, y - 5, 'measure'),
      ];
    }),

    line(20, 372, 700, 372, 'axis'),
    text(20, 394, 'beside every row', { cls: 'note' }),
    beside.map(([name, level], i) => [text(20 + 140 * i, 420, name), text(20 + 140 * i, 438, `level ${level}`, { cls: 'note' })]),

    text(20, 470, 'Shown: the recommended VDA Scope with the system and software plug-ins.', { cls: 'note' }),
  ],
};
