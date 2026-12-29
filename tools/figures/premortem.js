import { delayArc, event, line, path, reject, text, timeAxis } from '../lib/draw.js';

const [planned, meeting, failure] = [80, 180, 606];
const after = 156;
const before = 346;
const decisions = [270, 380, 490];

const chain = (to) => path(`M${failure} ${before - 6}C${failure - 40} ${before - 100} ${to + 40} ${before - 100} ${to} ${before - 8}`, 'ghost');

export default {
  file: 'processes/premortem.svg',
  title: 'Premortem: a plan judged after it has failed, and the same plan judged against an imagined failure before work starts',
  shows: ['time', 'feedback-delay'],
  height: 440,
  body: () => [
    text(20, 24, 'A premortem judges the plan early, before there is any outcome to see.', { cls: 'strong' }),
    text(20, 42, 'Schematic. The number of causes and their places are invented.', { cls: 'note' }),

    text(20, 72, 'Looking back after a failure', { cls: 'strong' }),
    line(planned, after, failure - 8, after, 'work'),
    delayArc(planned, failure - 4, after - 8, 42),
    text(343, 94, 'the plan is judged when it has already failed', { cls: 'on-loop', anchor: 'middle' }),
    event(planned, after),
    reject(failure, after, 7),
    text(planned, after + 24, 'plan', { anchor: 'middle' }),
    text(failure, after + 24, 'failure', { anchor: 'middle' }),

    text(20, 222, 'Premortem', { cls: 'strong' }),
    decisions.map(chain),
    text(420, 242, 'imagined causes, traced back to decisions', { anchor: 'middle' }),
    delayArc(planned, meeting, before - 8, 30),
    line(planned, before, meeting, before, 'work'),
    path(`M${meeting} ${before}H${failure - 8}`, 'ghost'),
    event(planned, before),
    event(meeting, before),
    decisions.map((x) => event(x, before)),
    reject(failure, before, 7),
    text(planned, before + 24, 'plan', { anchor: 'middle' }),
    text(meeting, before + 24, 'premortem', { anchor: 'middle' }),
    text(380, before + 24, 'decisions that can still change', { anchor: 'middle' }),
    text(failure + 20, before + 24, 'failure, imagined', { anchor: 'middle' }),
    timeAxis(20, 700, 408),
  ],
};
