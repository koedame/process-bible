import { line, gate, handoff, release, returnArc, event, text, timeAxis } from '../lib/draw.js';

const label = (x, y, content, cls = '') => text(x, y, content, { cls, anchor: 'middle' });

export default {
  file: 'processes/mlops.svg',
  title: 'A model is trained, checked against the current one at a gate, released in stages and watched, and a drop in quality sends new data back into training',
  shows: ['time', 'gate', 'feedback-delay'],
  height: 382,
  body: () => [
    text(20, 24, 'Releasing a model is one turn of a loop: watching it is what starts the next one.', { cls: 'strong' }),
    text(20, 42, 'Schematic, not to scale. Positions show order, not measured durations.', { cls: 'note' }),

    line(30, 210, 130, 210, 'work'),
    event(30, 210),
    label(80, 232, 'data checked', 'note'),
    line(130, 210, 240, 210, 'work'),
    event(130, 210),
    label(160, 250, 'training', 'note'),
    gate(248, 186, 48),
    label(248, 176, 'better than current?', 'note'),
    line(254, 210, 350, 210, 'work'),
    release(350, 210),
    label(368, 176, 'staged release', 'note'),
    line(350, 210, 440, 210, 'work'),
    release(440, 210),
    line(440, 210, 580, 210, 'done'),
    label(515, 232, 'monitored in production', 'note'),
    line(580, 210, 680, 210, 'wait'),
    event(580, 210),
    label(628, 250, 'quality drops', 'note'),

    returnArc(580, 40, 270, -40),
    label(310, 334, 'retrain on recent data', 'note'),

    timeAxis(30, 696, 354, 'time'),
  ],
};
