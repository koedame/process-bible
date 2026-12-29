import { arrowHead, commit, gate, line, merge, path, reject, text, timeAxis } from '../lib/draw.js';

const base = 200;
const full = 82;
const plan = 270;
const commits = 320;
const prompt = 364;

const level = (share) => base - (base - full) * share;
const starts = [150, 285, 420, 555];
const rejected = 2;
const tuned = starts[3];

const load = (x) => [line(x + 3, plan - 5, x + 3, base + 8, 'measure'), arrowHead(x + 3, base + 2, -Math.PI / 2, 'ink-fill')];

const context = (x) => [
  path(`M${x} ${base}L${x + 12} ${level(0.3)}L${x + 100} ${level(0.72)}H${x + 114}`, 'work'),
  path(`M${x + 114} ${level(0.72)}V${base}`, 'ghost'),
  gate(x + 108, level(0.86), base - level(0.86)),
];

const passed = (x) => [line(x + 108, base, x + 108, commits, 'measure'), merge(x + 108, plan), commit(x + 108, commits)];
const failed = (x) => [line(x + 108, base, x + 108, base + 34, 'measure'), reject(x + 108, base + 43, 6)];

export default {
  file: 'processes/ralph-loop.svg',
  title: 'Ralph loop over four passes: each context starts empty, loads the plan and specifications, takes one task and is thrown away, while the files and commits stay',
  shows: ['time', 'gate', 'handoff'],
  height: 462,
  body: () => [
    text(20, 24, 'The context is thrown away after each task. The files stay.', { cls: 'strong' }),
    text(20, 44, 'Schematic, sizes not measured. A thick bar is the fast checks.', { cls: 'note' }),

    line(146, full, 696, full, 'axis'),
    text(696, full - 7, 'context window full', { cls: 'note', anchor: 'end' }),
    line(146, base, 696, base, 'axis'),
    text(20, 140, 'in the context', { cls: 'strong' }),
    text(20, 158, 'window', { cls: 'strong' }),

    starts.map(context),
    text(starts[0] + 18, base - 7, 'load', { cls: 'note' }),
    starts.map((x, i) => text(x + 54, level(0.78), `task ${i + 1}`, { anchor: 'middle' })),
    starts.map((x, i) => text(x + 56, base + 18, `pass ${i + 1}`, { cls: 'note', anchor: 'middle' })),

    line(146, plan, 696, plan, 'axis'),
    text(20, plan - 2, 'plan and specs', { cls: 'strong' }),
    text(20, plan + 16, 'read, then updated', { cls: 'note' }),
    starts.map(load),

    line(146, commits, 696, commits, 'work'),
    text(20, commits - 2, 'commits', { cls: 'strong' }),
    text(20, commits + 16, 'when tests pass', { cls: 'note' }),
    starts.map((x, i) => (i === rejected ? failed(x) : passed(x))),
    text(starts[rejected] + 100, base + 47, 'rejected', { cls: 'note', anchor: 'end' }),

    line(146, prompt, 696, prompt, 'axis'),
    text(20, prompt - 2, 'prompt file', { cls: 'strong' }),
    text(20, prompt + 16, 'fed to every pass', { cls: 'note' }),
    commit(tuned, prompt),
    line(tuned, 394, tuned, prompt + 14, 'measure'),
    arrowHead(tuned, prompt + 7, -Math.PI / 2, 'ink-fill'),
    text(696, 410, 'a person watching the loop tunes the prompt', { cls: 'note', anchor: 'end' }),

    timeAxis(146, 704, 434, 'time'),
  ],
};
