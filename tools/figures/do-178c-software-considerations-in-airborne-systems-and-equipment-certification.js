import { gate, line, span, text, timeAxis } from '../lib/draw.js';

const lanes = [
  { label: 'planning', from: 130, to: 215, y: 88 },
  { label: 'development', from: 215, to: 465, y: 122 },
  { label: 'verification', from: 290, to: 620, y: 156 },
];

const reviews = [
  { x: 225, name: 'SOI #1', when: ['plans mostly', 'complete'] },
  { x: 360, name: 'SOI #2', when: ['≥50% of development', 'data (typical)'] },
  { x: 508, name: 'SOI #3', when: ['≥50% of verification', 'data (typical)'] },
  { x: 650, name: 'SOI #4', when: ['final build', 'verified'] },
];

const levels = [
  { name: 'D', effect: 'minor', count: 26, adds: 'code tested against high-level requirements' },
  { name: 'C', effect: 'major', count: 62, adds: '+ low-level requirements, statement coverage' },
  { name: 'B', effect: 'hazardous', count: 69, adds: '+ decision coverage, more independence' },
  { name: 'A', effect: 'catastrophic', count: 71, adds: '+ MC/DC coverage' },
];

const unit = 3;
const barStart = 150;

export default {
  file: 'processes/do-178c-software-considerations-in-airborne-systems-and-equipment-certification.svg',
  title: 'DO-178C: four reviews named by FAA Order 8110.49 (2003) look in as planning, development and verification data mature, and the objectives to satisfy grow from Level D to Level A',
  shows: ['time', 'gate'],
  height: 470,
  body: () => [
    text(20, 24, 'Reviews look in as data matures; the software level sets how much to show.', { cls: 'strong' }),
    text(20, 44, 'Schematic time. Reviews: FAA Order 8110.49 (2003), for DO-178B;', { cls: 'note' }),
    text(20, 60, 'a project may combine them or need more.', { cls: 'note' }),

    lanes.map((l) => [
      line(l.from, l.y, l.to, l.y, 'work'),
      text(20, l.y + 5, l.label),
    ]),

    reviews.map((r) => [
      gate(r.x, 68, 112),
      text(r.x, 198, r.name, { anchor: 'middle', cls: 'strong' }),
      r.when.map((w, i) => text(r.x, 216 + 16 * i, w, { cls: 'note', anchor: 'middle' })),
    ]),

    timeAxis(130, 704, 250),

    text(20, 292, 'DO-178C objectives by level, as a 2025 preprint counts them', { cls: 'strong' }),
    levels.map((l, i) => {
      const y = 322 + 38 * i;
      const end = barStart + l.count * unit;
      return [
        text(20, y + 5, `Level ${l.name}`),
        text(20, y + 21, l.effect, { cls: 'note' }),
        span(barStart, end, y),
        text(end + 12, y + 5, String(l.count), { cls: 'strong' }),
        text(barStart, y + 21, l.adds, { cls: 'note' }),
      ];
    }),
    text(700, 327, 'Level E: none', { cls: 'note', anchor: 'end' }),
  ],
};
