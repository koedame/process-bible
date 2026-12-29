import { gate, polygon, text, timeAxis } from '../lib/draw.js';

// Rows of OpenRegulatory's mapping table per clause group, as [needed by A, added by B, added by C].
const development = [
  { name: ['plan', ''], clause: '5.1', rows: [7, 4, 1] },
  { name: ['require-', 'ments'], clause: '5.2', rows: [5, 1, 0] },
  { name: ['archi-', 'tecture'], clause: '5.3', rows: [0, 5, 1] },
  { name: ['detailed', 'design'], clause: '5.4', rows: [0, 1, 3] },
  { name: ['units', ''], clause: '5.5', rows: [1, 3, 1] },
  { name: ['integra-', 'tion'], clause: '5.6', rows: [0, 8, 0] },
  { name: ['system', 'test'], clause: '5.7', rows: [3, 0, 0] },
  { name: ['release', ''], clause: '5.8', rows: [5, 3, 0] },
];
const alongside = [
  { name: ['mainte-', 'nance'], clause: '6', rows: [10, 0, 0] },
  { name: ['risk', ''], clause: '7', rows: [1, 10, 0] },
  { name: ['config-', 'uration'], clause: '8', rows: [8, 0, 0] },
  { name: ['problem', 'solving'], clause: '9', rows: [8, 0, 0] },
];

const base = 340;
const step = 13;
const size = 10;
const square = (x, y, cls) => polygon([[x, y], [x + 24, y], [x + 24, y + size], [x, y + size]], cls);
const triangle = (x, y) => polygon([[x, y + size], [x + 12, y - 1], [x + 24, y + size]], 'commit');
const marks = [(x, y) => square(x, y, 'ink-fill'), (x, y) => square(x, y, 'reject'), triangle];

const column = ({ name, clause, rows: [a, b, c] }, x) => {
  const units = [a, b, c].flatMap((count, i) => Array(count).fill(marks[i]));
  return [
    units.map((mark, i) => mark(x - 12, base - size - i * step)),
    text(x, base - units.length * step - 8, a === a + b + c ? `${a}` : `${a}·${a + b}·${a + b + c}`, { cls: 'note', anchor: 'middle' }),
    text(x, base + 18, name[0], { cls: 'note', anchor: 'middle' }),
    name[1] ? text(x, base + 34, name[1], { cls: 'note', anchor: 'middle' }) : [],
    text(x, base + 52, clause, { cls: 'note', anchor: 'middle' }),
  ];
};

export default {
  file: 'processes/iec-62304-medical-device-software-life-cycle-processes.svg',
  title: 'Rows of a clause table of IEC 62304 by safety class: class A owes no architecture, detailed design or integration rows, class B adds most of them, and class C adds a few more',
  shows: ['time', 'gate'],
  height: 450,
  body: () => [
    text(20, 24, 'Most of the extra rows arrive between class A and class B.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One mark per numbered requirement in a vendor’s table; marks are not effort.', { cls: 'note' }),
    text(20, 62, 'Numbers over a column: the count for class A · B · C. One number: the same for all.', { cls: 'note' }),

    text(20, 80, 'Class A · B · C in this table: 48 · 83 · 89 rows. It lists no rows for 5.7.1 and 5.7.2.', { cls: 'note' }),

    square(20, 98, 'ink-fill'),
    text(52, 108, 'A, B and C', { cls: 'note' }),
    square(150, 98, 'reject'),
    text(182, 108, 'B and C only', { cls: 'note' }),
    triangle(300, 98),
    text(332, 108, 'C only', { cls: 'note' }),

    text(20, 142, 'Development, by clause', {}),
    text(520, 142, 'Run alongside and after', {}),

    development.map((stage, i) => column(stage, 45 + i * 54)),
    gate(472, 158, base - 158),
    text(472, base + 18, 'ship', { cls: 'note', anchor: 'middle' }),
    alongside.map((stage, i) => column(stage, 530 + i * 52)),

    timeAxis(20, 464, 412, 'order of the clauses'),
  ],
};
