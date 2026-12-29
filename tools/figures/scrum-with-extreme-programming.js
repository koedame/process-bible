import { delayArc, event, text, timeAxis } from '../lib/draw.js';

const y = 224;
const start = 64;
const at = (hours) => 100 + (Math.log10(hours) + 1.78) * 120.7;
const shortCycle = at(1 / 6);
const hours = at(4);
const day = at(24);
const cycle = at(24 * 14);

export default {
  file: 'combine/scrum-with-extreme-programming.svg',
  title: 'Scrum with Extreme Programming: how long work runs before each check, on one compressed scale from very short cycles to weeks',
  shows: ['time', 'feedback-delay'],
  height: 476,
  body: () => [
    text(20, 22, 'XP checks the code within hours, where Scrum names no technique.', { cls: 'strong' }),
    text(20, 40, 'They meet at the end.', { cls: 'strong' }),
    text(20, 58, 'Schematic. The scale is compressed: each mark is several times later than the one before.', { cls: 'note' }),

    text(20, 84, 'Scrum', { cls: 'strong' }),
    delayArc(start, cycle, y - 8, 126),
    text((start + cycle) / 2, 76, 'the Sprint: Developers choose how much, the Review judges it', { cls: 'on-loop', anchor: 'middle' }),
    delayArc(start, day, y - 8, 62),
    text(336, 144, 'a day: the Daily Scrum checks the plan', { cls: 'on-loop', anchor: 'middle' }),
    text((start + day) / 2, 196, 'techniques are left to the team', { cls: 'note', anchor: 'middle' }),

    [start, shortCycle, hours, day, cycle].map((x) => event(x, y)),
    text(cycle + 10, y - 3, 'one end,', { cls: 'strong' }),
    text(cycle + 10, y + 15, 'two names', { cls: 'strong' }),

    delayArc(start, shortCycle, y + 8, -24),
    text(shortCycle + 6, 256, 'first: a unit test', { cls: 'on-loop' }),
    delayArc(start, hours, y + 8, -94),
    text(226, 281, 'hours: the whole system', { cls: 'on-loop', anchor: 'middle' }),
    text(226, 298, 'is integrated and tested', { cls: 'on-loop', anchor: 'middle' }),
    delayArc(start, cycle, y + 8, -140),
    text((start + cycle) / 2, 396, 'the iteration: the customer picks the stories, the customer’s tests judge them', { cls: 'on-loop', anchor: 'middle' }),
    text(20, 380, 'XP', { cls: 'strong' }),

    timeAxis(start, 704, 426, ''),
    text(start, 443, 'work starts', { cls: 'note', anchor: 'middle' }),
    text(hours, 443, 'a few hours', { cls: 'note', anchor: 'middle' }),
    text(day, 443, '1 day', { cls: 'note', anchor: 'middle' }),
    text(cycle, 443, '2 weeks', { cls: 'note', anchor: 'middle' }),
    text(704, 464, 'time until the check', { cls: 'note', anchor: 'end' }),
  ],
};
