import { branchLine, commit, handoff, line, merge, release, span, text, timeAxis } from '../lib/draw.js';

const main = 108;
const preProduction = 158;
const production = 208;

const trunk = 296;
const older = 346;
const newer = 396;

export default {
  file: 'processes/gitlab-flow.svg',
  title: 'GitLab Flow: environment branches and release branches against time',
  shows: ['time', 'branch-merge'],
  height: 456,
  body: () => [
    text(20, 24, 'Changes start on main. Other long-lived branches take them later.', { cls: 'strong' }),
    text(20, 44, 'Schematic of the 2014 text, where main is master. Two variants. Not to scale.', { cls: 'note' }),

    text(20, 72, 'Environment branches: commits flow downstream', { cls: 'strong' }),
    text(20, main + 4, 'main'),
    text(20, main + 21, '(staging)', { cls: 'note' }),
    text(20, preProduction + 4, 'pre-production'),
    text(20, production + 4, 'production'),
    line(140, main, 700, main, 'work'),
    line(140, preProduction, 700, preProduction, 'work'),
    line(140, production, 700, production, 'work'),
    [180, 220, 260, 400, 450, 500].map((x) => commit(x, main)),
    branchLine(280, main, 330, preProduction),
    merge(330, preProduction),
    text(346, preProduction - 10, 'merge request', { cls: 'note' }),
    branchLine(390, preProduction, 440, production),
    merge(440, production),
    release(466, production - 6),
    text(488, production - 10, 'deploy', { cls: 'on-done' }),
    span(400, 690, main - 14),
    text(545, main - 24, 'merged later: waits for the next merge down', { cls: 'note', anchor: 'middle' }),

    text(20, 260, 'Release branches: fix on main first if possible, then cherry-pick', { cls: 'strong' }),
    text(20, trunk + 4, 'main'),
    text(20, older + 4, '2-3-stable'),
    text(20, newer + 4, '2-4-stable'),
    line(140, trunk, 700, trunk, 'work'),
    branchLine(170, trunk, 220, older),
    line(220, older, 700, older, 'work'),
    branchLine(310, trunk, 360, newer),
    line(360, newer, 700, newer, 'work'),
    [150, 270, 450].map((x) => commit(x, trunk)),
    release(236, older - 6),
    text(256, older - 12, '2.3.0', { cls: 'on-done' }),
    release(384, newer - 6),
    text(404, newer - 12, '2.4.0', { cls: 'on-done' }),
    text(450, trunk - 12, 'bug fix', { cls: 'on-urgent', anchor: 'middle' }),
    handoff(454, trunk + 5, 500, older - 5),
    text(448, trunk + 30, 'cherry-pick', { cls: 'note', anchor: 'end' }),
    commit(502, older),
    release(540, older - 6),
    text(560, older - 12, '2.3.1', { cls: 'on-done' }),

    timeAxis(140, 704, 424),
  ],
};
