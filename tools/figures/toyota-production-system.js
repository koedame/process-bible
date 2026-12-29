import { event, handoff, heldItems, line, polygon, text, timeAxis } from '../lib/draw.js';

const next = 120;
const before = 250;
const pickups = [170, 400];

const diamond = (x, y) => polygon([[x, y - 9], [x + 9, y], [x, y + 9], [x - 9, y]], 'urgent-fill');

export default {
  file: 'processes/toyota-production-system.svg',
  title: 'Toyota Production System: the next process picks up parts, the preceding one replaces them before the next pick-up, and work stops on an abnormality',
  shows: ['time', 'handoff', 'wip-limit'],
  height: 374,
  body: () => [
    text(20, 24, 'Only what was taken is made again, and an abnormality stops the work.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Just-in-Time pull in two lanes, with a jidoka stop.', { cls: 'note' }),
    text(20, next - 30, 'Next process', { cls: 'strong' }),
    text(20, before + 46, 'Preceding process', { cls: 'strong' }),
    heldItems(30, 188, 3, { width: 30, height: 18 }),
    line(80, 184, 560, 184, 'ghost'),
    text(568, 188, 'small store', { cls: 'note' }),

    pickups.map((x) => [
      handoff(x, before - 72, x, next + 12),
      event(x, next),
      text(x + 12, next - 12, 'picks up', { cls: 'note' }),
      handoff(x + 90, before - 12, x + 90, before - 60),
      event(x + 90, before),
      text(x + 90, before + 24, 'replaces it', { cls: 'note', anchor: 'middle' }),
    ]),

    diamond(600, before),
    text(600, before - 22, 'abnormality: stop', { cls: 'on-urgent', anchor: 'middle' }),
    text(600, before + 24, 'andon lights,', { cls: 'note', anchor: 'middle' }),
    text(600, before + 42, 'people respond', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 344),
  ],
};
