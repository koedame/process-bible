import { commit, gate, line, returnArc, text, timeAxis } from '../lib/draw.js';

const y = 220;

export default {
  file: 'processes/plan-then-execute-agent-workflow.svg',
  title: 'Plan-then-execute: the agent reads and drafts a plan, the person revises it until it passes, and only then do files change',
  shows: ['time', 'gate'],
  height: 390,
  body: () => [
    text(20, 24, 'No file changes on the left of the bar.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Lengths are not measured. A dot on the solid line is a change to the code.', { cls: 'note' }),

    text(20, 100, 'read only', { cls: 'strong' }),
    text(410, 100, 'files change', { cls: 'strong' }),

    line(30, y, 360, y, 'ghost'),
    commit(80, y),
    text(80, y + 28, 'read the code', { cls: 'note', anchor: 'middle' }),
    commit(220, y),
    text(220, y + 28, 'propose a plan', { cls: 'note', anchor: 'middle' }),

    gate(370, y - 50, 100),
    text(370, y + 76, 'you approve', { anchor: 'middle' }),
    returnArc(362, 228, y - 14, 46),
    text(295, y - 90, 'revise until it matches', { cls: 'on-loop', anchor: 'middle' }),

    line(380, y, 620, y, 'work'),
    [430, 490, 550].map((x) => commit(x, y)),
    text(490, y + 28, 'change on a branch', { cls: 'note', anchor: 'middle' }),
    gate(630, y - 30, 60),
    text(630, y + 56, 'review the diff', { anchor: 'middle' }),

    timeAxis(20, 704, 350, 'time'),
  ],
};
