import { event, gate, handoff, line, path, text, timeAxis } from '../lib/draw.js';

export default {
  file: 'processes/production-readiness-review.svg',
  title: 'Production Readiness Review: a review after launch passes the pager to SRE, while early engagement starts at design',
  shows: ['time', 'gate', 'handoff'],
  height: 400,
  body: () => [
    text(20, 24, 'The later the review, the less can still change.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The lengths of the phases are invented.', { cls: 'note' }),

    text(20, 74, 'Simple model', { cls: 'strong' }),
    line(90, 130, 440, 130, 'work'),
    event(90, 130),
    event(250, 130),
    text(90, 154, 'design', { anchor: 'middle' }),
    text(250, 154, 'launch', { anchor: 'middle' }),
    text(350, 118, 'review', { anchor: 'middle' }),
    gate(440, 104, 52),
    handoff(446, 130, 520, 100),
    line(520, 100, 660, 100, 'done'),
    text(590, 88, 'SRE has the pager', { anchor: 'middle' }),

    text(20, 220, 'Early engagement', { cls: 'strong' }),
    line(90, 250, 440, 250, 'work'),
    line(90, 290, 440, 290, 'done'),
    event(90, 250),
    event(250, 250),
    text(90, 274, 'design', { anchor: 'middle' }),
    text(250, 274, 'launch', { anchor: 'middle' }),
    text(265, 314, 'SRE works alongside from design', { anchor: 'middle' }),
    handoff(446, 290, 520, 260),
    line(520, 260, 660, 260, 'done'),
    text(590, 248, 'SRE has the pager', { anchor: 'middle' }),

    timeAxis(20, 700, 368),
  ],
};
