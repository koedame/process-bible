import { branchLine, commit, event, gate, handoff, line, merge, release, span, text, timeAxis } from '../lib/draw.js';

const host = 270;
const guest = 150;
const [agree, leave, arrive, review, shipped] = [150, 188, 428, 470, 540];

export default {
  file: 'processes/innersource.svg',
  title: 'InnerSource: a guest team writes a change to a host team’s code instead of waiting for the host team to write it',
  shows: ['time', 'branch-merge', 'handoff', 'gate'],
  height: 448,
  body: () => [
    text(20, 24, 'The team that needs the change writes it; the team that owns the code decides.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Lengths are not measured times.', { cls: 'note' }),

    line(agree, 84, 690, 84, 'ghost'),
    text(agree, 74, 'without it: a feature request waits for the host team', { cls: 'note' }),

    text(20, guest - 10, 'Guest team', { cls: 'strong' }),
    text(20, guest + 8, 'needs a change', { cls: 'note' }),
    text(20, host - 4, 'Host team', { cls: 'strong' }),
    text(20, host + 14, 'owns the code', { cls: 'note' }),

    line(130, host, 690, host, 'work'),
    event(agree, host),
    text(agree - 6, host + 28, 'product owner', { cls: 'note' }),
    text(agree - 6, host + 45, 'agrees on the change', { cls: 'note' }),

    branchLine(leave, host, 250, guest),
    line(250, guest, 370, guest, 'work'),
    [262, 298, 334].map((x) => commit(x, guest)),
    branchLine(370, guest, review, host),

    handoff(282, host - 8, 282, guest + 14),
    ['trusted', 'committer', 'mentors'].map((words, i) => text(296, 196 + 17 * i, words, { cls: 'note' })),

    text(404, 132, 'pull request', { cls: 'on-work' }),
    gate(arrive + 6, guest + 40, 70),
    text(arrive + 18, guest + 44, 'host review', {}),
    merge(review, host),

    release(shipped, host, 40),
    text(shipped + 20, host - 34, 'released', { cls: 'on-done' }),

    span(shipped, 660, 340),
    text(600, 362, 'optional warranty, e.g. 30 days:', { cls: 'note', anchor: 'middle' }),
    text(600, 379, 'guest team fixes bugs', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 690, 414),
  ],
};
