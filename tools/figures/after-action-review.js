import { branchLine, event, line, path, span, text, timeAxis } from '../lib/draw.js';

const y = 200;

export default {
  file: 'processes/after-action-review.svg',
  title: 'After action review: plan and action compared at once, with actions carried into the next plan',
  shows: ['time', 'feedback-delay'],
  height: 366,
  body: () => [
    text(20, 24, 'The review comes right after the action, and feeds the next plan.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The gap is what the group asks about.', { cls: 'note' }),

    event(60, y),
    line(60, y, 340, y, 'ghost'),
    branchLine(60, y, 340, 264, 'work'),
    line(352, y, 352, 264, 'measure'),
    line(346, y, 358, y, 'measure'),
    line(346, 264, 358, 264, 'measure'),
    text(200, y - 12, 'what was supposed to happen', { anchor: 'middle' }),
    text(160, 270, 'what did happen', { cls: 'on-work', anchor: 'middle' }),
    text(372, 232, 'the gap'),
    text(372, 249, 'why?', { cls: 'note' }),

    event(470, y),
    text(470, y + 26, 'review', { cls: 'strong', anchor: 'middle' }),
    line(352, y, 462, y, 'ghost'),
    path(`M478 ${y}C520 ${y} 540 150 580 150`, 'loop'),
    line(580, 150, 690, 150, 'loop'),
    text(690, 138, 'next plan', { cls: 'on-loop', anchor: 'end' }),
    text(690, 170, 'repeat or change', { cls: 'note', anchor: 'end' }),
    span(340, 470, 296),
    text(405, 318, 'as short as possible', { cls: 'note', anchor: 'middle' }),
    timeAxis(20, 704, 342),
  ],
};
