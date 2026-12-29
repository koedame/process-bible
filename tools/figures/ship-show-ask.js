import { branchLine, carry, commit, delayArc, event, gate, line, merge, release, span, text, timeAxis } from '../lib/draw.js';

const ready = 132;
const ship = 112;
const show = 188;
const showBranch = 230;
const ask = 360;
const askBranch = 424;

export default {
  file: 'processes/ship-show-ask.svg',
  title: 'Ship, Show and Ask: when each change goes live and when feedback on it arrives',
  shows: ['time', 'feedback-delay', 'branch-merge', 'gate'],
  height: 500,
  body: () => [
    text(20, 24, 'Only Ask holds the change back until people have answered.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The same change by each of the three routes. Deployment time is not drawn.', { cls: 'note' }),

    text(20, ship + 4, 'Ship'),
    text(20, show + 4, 'Show'),
    text(20, ask + 4, 'Ask'),
    [ship, show, ask].map((y) => line(84, y, 700, y, 'work')),

    commit(ready, ship),
    release(ready, ship - 6),
    text(ready + 22, ship - 14, 'no review, no waiting: goes live', { cls: 'on-done' }),
    text(ready + 22, ship + 24, 'the usual Continuous Integration techniques make it safe', { cls: 'note' }),

    branchLine(92, show, ready, showBranch),
    line(ready, showBranch, 196, showBranch, 'work'),
    branchLine(196, showBranch, 252, show),
    commit(ready, showBranch),
    gate(184, showBranch - 14, 28),
    text(184, showBranch + 34, 'automated checks', { cls: 'note', anchor: 'middle' }),
    merge(252, show),
    release(252, show - 7),
    text(274, show - 14, 'merged, goes live', { cls: 'on-done' }),
    delayArc(252, 470, show, -44),
    event(470, show),
    text(361, show + 62, 'comments arrive afterwards', { cls: 'on-loop', anchor: 'middle' }),
    carry([470], 620, show, 30),
    commit(620, show),
    text(620, show + 24, 'a later change', { cls: 'note', anchor: 'middle' }),

    branchLine(92, ask, ready, askBranch),
    line(ready, askBranch, 508, askBranch, 'work'),
    branchLine(508, askBranch, 564, ask),
    commit(ready, askBranch),
    delayArc(ready, 448, askBranch, 40),
    event(448, askBranch),
    commit(492, askBranch),
    merge(564, ask),
    release(564, ask - 7),
    text(586, ask - 14, 'goes live', { cls: 'on-done' }),
    text(290, askBranch - 46, 'open pull request, discuss', { cls: 'on-loop', anchor: 'middle' }),
    span(ready, 448, askBranch + 22),
    text(290, askBranch + 42, 'waits for feedback', { cls: 'on-wait', anchor: 'middle' }),

    text(700, askBranch + 28, 'the article names no check here', { cls: 'note', anchor: 'end' }),

    timeAxis(84, 704, 478),
  ],
};
