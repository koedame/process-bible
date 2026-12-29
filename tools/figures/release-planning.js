import { line, release, text, timeAxis, timebox } from '../lib/draw.js';

const first = 40;
const width = 92;

const card = (x, y) => `<rect class="card" x="${x}" y="${y}" width="22" height="30" rx="3"/>`;

const plan = (cards, y) =>
  cards.map((count, i) => {
    const x = first + i * width;
    return [timebox(x + 2, x + width - 2, y, 46), Array.from({ length: count }, (_, k) => card(x + 9 + k * 26, y + 8))];
  });

const flag = (iterations, y, name) => {
  const x = first + iterations * width + 6;
  return [release(x, y + 46, 58), text(x + 20, y + 30, name, { cls: 'on-done' })];
};

export default {
  file: 'processes/release-planning.svg',
  title: 'Release planning: at a slower measured pace, a team that keeps the date moves cards to a later release, and a team that keeps the cards moves the date',
  shows: ['time'],
  height: 438,
  body: () => [
    text(20, 24, 'At a slower pace, either cards leave the release or the date moves.', { cls: 'strong' }),
    text(20, 44, 'Schematic. A card is one story, a shaded block one iteration. The numbers are invented.', { cls: 'note' }),

    text(20, 86, 'The plan: three cards an iteration', { cls: 'strong' }),
    plan([3, 3, 3], 100),
    flag(3, 100, 'release'),

    text(20, 184, 'Two an iteration, date kept (planning by time)', { cls: 'strong' }),
    plan([2, 2, 2], 198),
    flag(3, 198, 'release'),
    [0, 1, 2].map((k) => card(520 + k * 26, 206)),
    text(557, 260, 'to a later release', { cls: 'on-wait', anchor: 'middle' }),

    text(20, 292, 'Two an iteration, cards kept (planning by scope)', { cls: 'strong' }),
    plan([2, 2, 2, 2, 1], 306),
    flag(5, 306, 'release, later'),

    line(first + 3 * width + 6, 362, first + 3 * width + 6, 388, 'ghost'),
    text(first + 3 * width + 6, 402, 'planned date', { cls: 'note', anchor: 'middle' }),
    timeAxis(20, 704, 412),
  ],
};
