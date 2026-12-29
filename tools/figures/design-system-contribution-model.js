import { event, gate, heldItems, line, release, returnArc, span, text, timeAxis } from '../lib/draw.js';

const y = 220;
const [propose, first, waiting, start, review, publish] = [44, 150, 200, 300, 520, 610];

export default {
  file: 'processes/design-system-contribution-model.svg',
  title: 'GOV.UK Design System contribution path: two gates, work with weekly catch-ups, and publication',
  shows: ['time', 'gate'],
  height: 420,
  body: () => [
    text(20, 24, 'A contribution passes one gate as an idea and another as finished work.', { cls: 'strong' }),
    text(20, 44, 'Schematic of the GOV.UK Design System path. Lengths are not measured times.', { cls: 'note' }),

    line(propose, y, publish, y, 'work'),
    event(propose, y),
    text(20, y + 30, 'proposal with', { cls: 'note' }),
    text(20, y + 47, 'evidence of need', { cls: 'note' }),

    gate(first, y - 72, 117),
    text(first, y - 97, 'useful and', { anchor: 'middle' }),
    text(first, y - 80, 'unique?', { anchor: 'middle' }),

    heldItems(waiting, y - 24, 3),
    text(waiting + 18, y + 30, 'waits for priority,', { cls: 'note', anchor: 'middle' }),
    text(waiting + 18, y + 47, 'or someone starts', { cls: 'note', anchor: 'middle' }),

    [start, start + 40, start + 80, start + 120, start + 160].map((x) => event(x, y)),
    text(start + 80, y + 30, 'research, build, test', { anchor: 'middle' }),
    text(start + 80, y + 47, 'a catch-up every week', { cls: 'note', anchor: 'middle' }),

    gate(review + 14, y - 72, 117),
    text(review + 14, y - 97, 'usable, consistent,', { anchor: 'middle' }),
    text(review + 14, y - 80, 'versatile?', { anchor: 'middle' }),

    returnArc(review + 2, start + 80, y - 12, 34),
    text(382, 92, 'recommendations to address first', { cls: 'on-loop', anchor: 'middle' }),

    release(publish, y, 50),
    text(publish + 20, y - 44, 'published', { cls: 'on-done' }),

    span(propose, first, 320),
    text((propose + first) / 2, 340, 'idea', { cls: 'note', anchor: 'middle' }),
    span(start, review + 14, 320),
    text((start + review) / 2, 340, 'contributor works with the system team', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 700, 386),
  ],
};
