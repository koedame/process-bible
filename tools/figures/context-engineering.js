import { branchLine, commit, line, path, text, timeAxis } from '../lib/draw.js';

const base = 270;
const sub = 340;
const steps = `M80 ${base - 40}H150V${base - 70}H220V${base - 100}H290V${base - 130}H360V${base - 144}H520V${base - 60}H660V${base - 90}H700`;

export default {
  file: 'processes/context-engineering.svg',
  title: 'Context engineering: instructions load first, reads add up, a subagent returns a summary, and compaction shrinks the history',
  shows: ['time', 'handoff'],
  height: 420,
  body: () => [
    text(20, 24, 'Watch what is added to the window, and what stays out.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Height is how much is in the context window; sizes are not measured.', { cls: 'note' }),

    line(70, base, 700, base, 'axis'),
    path(steps, 'work'),

    text(80, base - 20, 'instructions', { cls: 'note' }),
    text(150, base - 78, 'file read', { cls: 'note' }),
    text(220, base - 108, 'file read', { cls: 'note' }),
    text(290, base - 152, 'command output', { cls: 'note' }),
    text(410, base - 152, 'summary only', { cls: 'note' }),
    text(528, base - 68, 'compacted', { cls: 'note' }),

    branchLine(300, base + 8, 350, sub),
    line(350, sub, 390, sub, 'work'),
    commit(350, sub),
    commit(390, sub),
    branchLine(390, sub, 440, base + 8),
    text(370, sub + 24, 'subagent reads in its own window', { cls: 'note', anchor: 'middle' }),

    timeAxis(20, 704, 390, 'time in one session'),
  ],
};
