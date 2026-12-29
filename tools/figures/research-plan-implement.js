import { gate, line, path, text, timeAxis } from '../lib/draw.js';

const base = 300;
const full = 100;
const level = (share) => base - (base - full) * share;

const stage = (from, to) => path(`M${from} ${level(0.05)}L${to} ${level(0.55)}`, 'work');
const drop = (x) => path(`M${x} ${level(0.55)}L${x} ${level(0.05)}`, 'ghost');

export default {
  file: 'processes/research-plan-implement.svg',
  title: 'Research-Plan-Implement: each stage fills part of the context window, then starts again from a written file',
  shows: ['time', 'gate', 'handoff'],
  height: 390,
  body: () => [
    text(20, 24, 'Each stage starts again from a short written file.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Height is the share of the context window in use; the shape is not measured.', { cls: 'note' }),

    text(20, full + 4, '100%', { cls: 'note' }),
    text(20, level(0.6) + 4, '60%', { cls: 'note' }),
    text(20, level(0.4) + 4, '40%', { cls: 'note' }),
    line(70, full, 700, full, 'axis'),
    line(70, level(0.6), 700, level(0.6), 'ghost'),
    line(70, level(0.4), 700, level(0.4), 'ghost'),
    text(696, full + 18, 'window full', { cls: 'note', anchor: 'end' }),

    stage(80, 220), drop(220),
    stage(280, 420), drop(420),
    stage(480, 660),
    gate(250, level(0.3), 90),
    gate(450, level(0.3), 90),

    text(150, base + 24, 'research', { cls: 'strong', anchor: 'middle' }),
    text(350, base + 24, 'plan', { cls: 'strong', anchor: 'middle' }),
    text(570, base + 24, 'implement', { cls: 'strong', anchor: 'middle' }),
    text(250, base + 46, 'person reviews', { cls: 'note', anchor: 'middle' }),
    text(450, base + 46, 'person reviews', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 366, 'time'),
  ],
};
