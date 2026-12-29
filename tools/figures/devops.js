import { commit, delayArc, event, gate, handoff, line, path, release, text, timeAxis } from '../lib/draw.js';

const dev = 160;
const ops = 224;
const shared = 370;
const changes = [180, 300, 420, 540];

export default {
  file: 'processes/devops.svg',
  title: 'DevOps: across a wall a change waits and production is heard late, and on a shared path each change is released and heard from soon',
  shows: ['time', 'feedback-delay', 'handoff', 'gate'],
  height: 470,
  body: () => [
    text(20, 24, 'Without the wall, a team learns sooner what its change does.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The number of changes and the lengths of the waits are invented.', { cls: 'note' }),
    commit(28, 62),
    text(40, 67, 'a change', { cls: 'note' }),
    release(134, 70, 18),
    text(154, 67, 'released to production', { cls: 'note' }),
    event(346, 62),
    text(360, 67, 'developers hear what production shows', { cls: 'note' }),

    text(20, 100, 'Developers and operators apart', { cls: 'strong' }),
    text(20, dev + 5, 'developers'),
    text(20, ops + 5, 'operators'),
    line(150, dev, 310, dev, 'work'),
    changes.slice(0, 3).map((_, i) => commit(180 + i * 45, dev)),
    gate(340, dev - 24, ops - dev + 48),
    handoff(310, dev, 370, ops),
    text(340, ops + 42, 'ticket over the wall', { cls: 'note', anchor: 'middle' }),
    path(`M370 ${ops}H500`, 'wait'),
    text(435, ops - 10, 'waits', { cls: 'on-wait', anchor: 'middle' }),
    line(500, ops, 690, ops, 'work'),
    release(510, ops),
    delayArc(180, 640, dev - 10, 56, { endY: ops - 10 }),
    text(470, 100, 'until developers hear from production', { cls: 'on-loop', anchor: 'middle' }),
    event(640, ops),

    text(20, 310, 'Shared responsibility', { cls: 'strong' }),
    text(20, shared - 10, 'developers and'),
    text(20, shared + 17, 'operators'),
    line(150, shared, 690, shared, 'work'),
    changes.map((x) => [commit(x, shared), release(x + 36, shared), delayArc(x, x + 80, shared - 8, 34), event(x + 80, shared)]),
    text(440, 310, 'production is heard from after each release', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(20, 704, 436),
  ],
};
