import { branchLine, commit, gate, line, merge, release, span, text, timeAxis } from '../lib/draw.js';

const panel = (top) => ({ top, main: top + 32, branch: top + 78 });
const merged = panel(70);
const deployed = panel(196);
const docs = panel(322);

const lanes = ({ top, main, branch }, title) => [
  text(20, top + 4, title, { cls: 'strong' }),
  text(20, main + 4, 'main'),
  text(20, branch + 4, 'branch'),
  line(100, main, 700, main, 'work'),
  branchLine(120, main, 170, branch),
  [200, 240, 280].map((x) => commit(x, branch)),
];

export default {
  file: 'processes/github-flow.svg',
  title: 'GitHub Flow: one branch per change, and three accounts of where the deploy goes',
  shows: ['time', 'branch-merge', 'gate'],
  height: 476,
  body: () => [
    text(20, 24, 'One branch per change. The deploy moves around the merge.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One change, drawn three times. Lengths are not measured.', { cls: 'note' }),

    lanes(merged, 'Chacon, 2011: merge, then deploy'),
    line(170, merged.branch, 390, merged.branch, 'work'),
    branchLine(390, merged.branch, 450, merged.main),
    gate(370, merged.branch - 12, 24),
    text(370, merged.branch + 29, 'sign-off and CI', { cls: 'note', anchor: 'middle' }),
    merge(450, merged.main),
    release(490, merged.main - 6),
    text(512, merged.main - 10, 'deploy at once', { cls: 'on-done' }),

    lanes(deployed, 'GitHub.com, 2015: deploy the branch, then merge'),
    line(170, deployed.branch, 540, deployed.branch, 'work'),
    branchLine(540, deployed.branch, 600, deployed.main),
    gate(320, deployed.branch - 12, 24),
    text(320, deployed.branch + 29, 'CI, review, staging', { cls: 'note', anchor: 'middle' }),
    release(390, deployed.branch - 6),
    text(412, deployed.branch - 10, 'deploy', { cls: 'on-done' }),
    span(390, 540, deployed.branch + 14),
    text(465, deployed.branch + 34, 'confirmed in production', { cls: 'note', anchor: 'middle' }),
    merge(600, deployed.main),

    lanes(docs, 'GitHub Docs, read in 2026: approve, merge, delete the branch'),
    line(170, docs.branch, 390, docs.branch, 'work'),
    branchLine(390, docs.branch, 450, docs.main),
    gate(370, docs.branch - 12, 24),
    text(370, docs.branch + 29, 'approval', { cls: 'note', anchor: 'middle' }),
    merge(450, docs.main),
    text(470, docs.branch + 4, 'branch deleted', { cls: 'note' }),
    text(470, docs.main - 10, 'no deploy step listed', { cls: 'note' }),

    timeAxis(100, 704, 444),
  ],
};
