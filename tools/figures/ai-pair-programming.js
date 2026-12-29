import { commit, delayArc, gate, handoff, heldItems, line, path, reject, text, timeAxis } from '../lib/draw.js';

const developer = 150;
const assistant = 250;
const large = 390;

// One round: the developer asks, the assistant answers, and the answer reaches the developer.
const round = (from) => [handoff(from, developer + 8, from + 30, assistant - 8), handoff(from + 50, assistant - 8, from + 80, developer + 8)];
// A round that changes a file also leaves a change in the assistant's lane.
const change = (from) => [...round(from), commit(from + 40, assistant)];
const check = (x) => gate(x, developer - 16, 32);

export default {
  file: 'processes/ai-pair-programming.svg',
  title: 'AI pair programming: a developer and an assistant pass small steps back and forth, and each change is checked before it is kept or thrown away',
  shows: ['time', 'handoff', 'gate', 'feedback-delay'],
  height: 476,
  body: () => [
    text(20, 24, 'Small steps: each change is checked before the next one is asked for.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Lengths are not measured. A bar is the developer’s check: read the change, run the tests.', { cls: 'note' }),

    text(20, developer + 5, 'developer', { cls: 'strong' }),
    text(20, assistant + 5, 'assistant', { cls: 'strong' }),
    line(110, developer, 700, developer, 'ghost'),
    line(110, assistant, 700, assistant, 'ghost'),

    text(178, 72, 'talk it over', { anchor: 'middle' }),
    text(178, 90, 'no files change', { cls: 'note', anchor: 'middle' }),
    round(130),

    text(336, 72, 'one step', { anchor: 'middle' }),
    text(336, 90, 'passes: commit', { cls: 'note', anchor: 'middle' }),
    change(270),
    delayArc(270, 368, developer - 8, 24, { endY: developer - 20 }),
    check(374),
    commit(400, developer),

    text(486, 72, 'next step', { anchor: 'middle' }),
    text(486, 90, 'fails: discard', { cls: 'note', anchor: 'middle' }),
    change(420),
    delayArc(420, 518, developer - 8, 24, { endY: developer - 20 }),
    check(524),
    path(`M527 ${developer}L548 ${developer - 26}`, 'ghost'),
    reject(553, developer - 32),

    text(636, 72, 'asked again', { anchor: 'middle' }),
    text(636, 90, 'passes: commit', { cls: 'note', anchor: 'middle' }),
    change(570),
    delayArc(570, 668, developer - 8, 24, { endY: developer - 20 }),
    check(674),
    commit(696, developer),

    text(20, 308, 'For comparison: one large request, checked once at the end.', { cls: 'strong' }),
    text(20, large + 5, 'developer', { cls: 'strong' }),
    line(110, large, 700, large, 'ghost'),
    delayArc(130, 640, large - 8, 44),
    check(650).replace(`y="${developer - 16}"`, `y="${large - 16}"`),
    heldItems(560, large + 24, 5),
    text(548, large + 30, 'changes nobody has read yet', { cls: 'on-wait', anchor: 'end' }),

    timeAxis(20, 704, 450, 'time in one session'),
  ],
};
