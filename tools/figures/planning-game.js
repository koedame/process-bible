import { carry, event, handoff, line, span, text, timeAxis, timebox } from '../lib/draw.js';

const customer = 150;
const programmers = 300;

export default {
  file: 'processes/planning-game.svg',
  title: 'Planning Game: estimates and choices pass between customer and programmers, for a release and then for each iteration',
  shows: ['time', 'handoff'],
  height: 442,
  body: () => [
    text(20, 24, 'Programmers put the price on the work; the customer chooses what to buy with it.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Arrows between the two lanes are hand-offs.', { cls: 'note' }),

    timebox(112, 250, 64, 300),
    timebox(256, 582, 64, 300),
    timebox(588, 704, 64, 300),
    text(120, 82, 'Release planning', { cls: 'note' }),
    text(264, 82, 'Iteration', { cls: 'note' }),
    text(596, 82, 'Next iteration', { cls: 'note' }),

    text(20, customer + 5, 'Customer', { cls: 'strong' }),
    text(20, programmers + 5, 'Programmers', { cls: 'strong' }),
    line(132, customer, 704, customer, 'axis'),
    line(132, programmers, 704, programmers, 'axis'),

    event(142, programmers),
    handoff(142, programmers - 8, 182, customer + 9),
    event(186, customer),
    text(120, programmers + 24, 'estimate', { cls: 'note' }),
    text(120, programmers + 41, 'each story', { cls: 'note' }),
    text(120, customer - 34, 'choose the', { cls: 'note' }),
    text(120, customer - 17, "release's stories", { cls: 'note' }),
    text(164, 232, 'estimates', { cls: 'note' }),

    event(278, customer),
    handoff(278, customer + 8, 310, programmers - 9),
    event(314, programmers),
    text(264, customer - 34, 'choose this', { cls: 'note' }),
    text(264, customer - 17, "iteration's stories", { cls: 'note' }),
    text(264, programmers + 24, 'split into tasks,', { cls: 'note' }),
    text(264, programmers + 41, 'sign up, estimate', { cls: 'note' }),

    handoff(324, programmers - 8, 388, customer + 9),
    event(394, customer),
    text(384, customer - 34, 'too much: put', { cls: 'note' }),
    text(384, customer - 17, 'a story off', { cls: 'note' }),
    text(370, 232, 'task total', { cls: 'note' }),

    line(408, programmers, 566, programmers, 'work'),
    event(566, programmers),
    text(422, programmers + 24, 'build and test', { cls: 'note' }),

    carry([566], 620, programmers, 52),
    event(620, programmers),
    text(630, 232, 'work done', { cls: 'on-loop' }),
    text(630, 249, 'sets the', { cls: 'on-loop' }),
    text(630, 266, 'next limit', { cls: 'on-loop' }),

    span(256, 582, 388),
    text(419, 407, 'one iteration, 1 to 3 weeks', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 420),
  ],
};
