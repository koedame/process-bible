import { line, text, timeAxis, timebox, branchLine, reject, handoff, event } from '../lib/draw.js';

const main = 130;
const side = 270;
const leave = 150;
const boxFrom = 240;
const boxTo = 400;
const back = 480;

export default {
  file: 'processes/spike.svg',
  title: 'Spike: a short side experiment leaves the planned work, returns an answer and its code is usually discarded',
  shows: ['time', 'branch-merge'],
  height: 400,
  body: () => [
    text(20, 24, 'The answer comes back into planning. The code is usually thrown away.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The box stands for a short period; how long differs by source.', { cls: 'note' }),

    text(20, main - 14, 'planned work', { cls: 'note' }),
    line(20, main, leave, main, 'work'),
    line(leave, main, back, main, 'ghost'),
    line(back, main, 700, main, 'work'),
    event(back, main),
    text(back + 14, main - 14, 'plan with the answer', { cls: 'on-work' }),
    text(leave + 14, main - 14, 'what depends on the answer waits', { cls: 'note' }),

    timebox(boxFrom, boxTo, 224, 96),
    text(boxFrom + 8, 242, 'spike, short time', { cls: 'note' }),
    branchLine(leave, main, boxFrom, side, 'loop'),
    line(boxFrom, side, boxTo, side, 'loop'),
    handoff(boxTo, side - 8, back - 4, main + 10),
    text(boxTo + 48, 214, 'answer', { cls: 'on-done' }),

    line(boxTo, side, boxTo + 50, side + 30, 'ghost'),
    reject(boxTo + 58, side + 35, 7),
    text(boxTo + 76, side + 40, 'code usually thrown away', { cls: 'on-urgent' }),

    timeAxis(20, 704, 356),
  ],
};
