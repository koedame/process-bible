import { text, timeAxis } from '../lib/draw.js';

const stages = [
  { label: ['modeling and', 'coding rules'], of: 8, high: [4, 6, 7, 8] },
  { label: ['architecture', 'verification'], of: 7, high: [1, 1, 3, 5] },
  { label: ['unit design', 'verification'], of: 8, high: [1, 2, 5, 5] },
  { label: ['unit', 'testing'], of: 5, high: [2, 2, 3, 5] },
  { label: ['unit code', 'coverage'], of: 3, high: [1, 2, 1, 2] },
  { label: ['integration', 'coverage'], of: 2, high: [0, 0, 2, 2] },
  { label: ['test', 'environments'], of: 3, high: [2, 2, 3, 3] },
];

const BASE = 290;
const UNIT = 20;

const bar = (x, count, cls) => `<rect class="${cls}" x="${x}" y="${BASE - count * UNIT}" width="17" height="${count * UNIT}"/>`;

export default {
  file: 'processes/iso-26262-6-product-development-at-the-software-level.svg',
  title: 'ISO 26262-6: how many methods in seven of its tables, as a 2012 thesis reproduces them, are highly recommended at each ASIL',
  shows: ['time'],
  height: 392,
  body: () => [
    text(20, 24, 'A higher ASIL raises the bar unevenly from stage to stage.', { cls: 'strong' }),
    text(20, 44, 'Height: number of methods. Solid: highly recommended (++). Dashed frame: all methods in the table.', { cls: 'note' }),
    text(20, 62, 'From a 2010 version, via a 2012 thesis. Bars: ASIL A to D. Stage widths are not durations.', { cls: 'note' }),

    stages.map((stage, i) => {
      const left = 26 + 97 * i;
      return [
        stage.high.map((count, asil) => {
          const x = left + 21 * asil;
          return [
            bar(x, stage.of, 'ghost'),
            count ? bar(x, count, 'commit') : '',
            text(x + 8.5, BASE - count * UNIT - 5, String(count), { anchor: 'middle' }),
            text(x + 8.5, BASE + 16, 'ABCD'[asil], { cls: 'note', anchor: 'middle' }),
          ];
        }),
        stage.label.map((word, row) => text(left + 40, BASE + 36 + 16 * row, word, { cls: 'note', anchor: 'middle' })),
      ];
    }),

    timeAxis(20, 704, 364, 'order of work'),
  ],
};
