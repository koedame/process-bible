import { event, handoff, path, returnArc, text, timeAxis, timebox } from '../lib/draw.js';

const [meta, eat, scaled, team] = [110, 180, 260, 340];
const days = [240, 320, 400, 480, 560];

export default {
  file: 'processes/scrum-at-scale.svg',
  title: 'Scrum@Scale: blocked work moves up daily, direction comes back at least once a Sprint',
  shows: ['time', 'handoff', 'feedback-delay'],
  height: 440,
  body: () => [
    text(20, 24, 'Impediments travel daily; priorities at least once a Sprint.', { cls: 'strong' }),
    text(20, 44, 'Schematic of one Sprint. Straight arrows pass something on; the arc returns direction.', { cls: 'note' }),

    timebox(200, 610, 68, 296),

    text(20, meta + 5, 'Executive MetaScrum'),
    event(220, meta),
    event(650, meta),
    text(20, eat + 5, 'Executive Action Team'),
    text(20, scaled + 5, 'scaled Daily Scrum'),
    text(20, team + 5, 'team Daily Scrums'),

    days.map((x) => [event(x, team), event(x + 16, scaled), handoff(x + 3, team - 9, x + 14, scaled + 10)]),
    [days[1], days[3]].map((x) => [handoff(x + 20, scaled - 9, x + 38, eat + 10), event(x + 40, eat)]),
    text(420, 148, 'what the teams cannot remove', { cls: 'note', anchor: 'middle' }),

    returnArc(220, 240, meta + 8, -20, { endY: team - 10 }),
    text(228, 90, 'direction, at least once a Sprint', { cls: 'on-loop' }),

    text(405, 388, '1 Sprint', { cls: 'note', anchor: 'middle' }),
    timeAxis(20, 704, 408),
  ],
};
