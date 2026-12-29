import { delayArc, event, gate, line, text, timeAxis, timebox } from '../lib/draw.js';

const y = 250;
const phases = [[20, 180, 'Inception'], [184, 560, 'Construction'], [564, 704, 'Transition']];
const gates = [[180, ['stakeholder', 'consensus']], [260, ['proven', 'architecture']], [400, ['project', 'viability']], [560, ['sufficient', 'functionality']], [680, ['production', 'ready']]];

export default {
  file: 'processes/disciplined-agile.svg',
  title: 'Disciplined Agile delivery life cycle: three phases with milestone gates on one time axis',
  shows: ['time', 'gate', 'feedback-delay'],
  height: 420,
  body: () => [
    text(20, 24, 'Each gate asks whether to go on, before the project ends.', { cls: 'strong' }),
    text(20, 44, 'Schematic of one project. The bars are milestones; phase lengths are not to scale.', { cls: 'note' }),

    phases.map(([a, b, name]) => [timebox(a, b, 150, 120), text((a + b) / 2, 170, name, { anchor: 'middle' })]),
    line(20, y, 704, y, 'work'),
    gates.map(([x, words]) => [gate(x, y - 22, 44), words.map((w, i) => text(x, y + 46 + i * 16, w, { cls: 'note', anchor: 'middle' }))]),

    event(200, y),
    delayArc(200, 255, y - 8, 40),
    text(194, 192, 'architecture shown with working code', { cls: 'on-loop strong' }),

    timeAxis(20, 704, 360),
  ],
};
