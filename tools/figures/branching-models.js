import { branchLine, commit, line, merge, path, release, text, timeAxis } from '../lib/draw.js';

const start = 150;
const day = 52;
const at = (d) => start + day * d;
const end = at(10);
const bend = 20;

const changes = [
  ['A', 0.4, 1.5],
  ['B', 1.8, 3],
  ['C', 5.6, 7],
];
const releaseDays = [5, 10];

const changesOn = (base, lane) =>
  changes.map(([name, from, to]) => [
    branchLine(at(from), base, at(from) + bend, lane),
    line(at(from) + bend, lane, at(to) - bend, lane, 'work'),
    branchLine(at(to) - bend, lane, at(to), base),
    commit((at(from) + at(to)) / 2, lane),
    merge(at(to), base),
    text((at(from) + at(to)) / 2, lane + 20, name, { cls: name === 'B' ? 'strong' : 'note', anchor: 'middle' }),
  ]);

const lane = (y, name) => [text(20, y + 4, name, { cls: 'note' })];
const longLived = (y, name) => [lane(y, name), line(start, y, end, y, 'work')];
const releaseLines = (from, to) => releaseDays.map((d) => line(at(d), from, at(d), to, 'axis'));
const title = (y, name, path_, x = 250) => [text(20, y, name, { cls: 'strong' }), text(x, y, path_, { cls: 'note' })];
const waits = (d, label, y) => [path(d, 'wait'), text(at(3) + 6, y, label, { cls: 'on-wait' })];

function trunkBased(top) {
  const [releaseLane, trunk, branches] = [top + 30, top + 62, top + 92];
  return [
    title(top, 'Trunk-Based Development', 'B: one merge into the trunk, then a release branch is cut'),
    releaseLines(top + 10, branches),
    lane(releaseLane, 'release'),
    longLived(trunk, 'trunk'),
    lane(branches, 'branches'),
    changesOn(trunk, branches),
    releaseDays.map((d) => [
      branchLine(at(d - 1), trunk, at(d - 1) + bend, releaseLane),
      line(at(d - 1) + bend, releaseLane, at(d), releaseLane, 'work'),
      release(at(d), releaseLane - 6, 18),
    ]),
    waits(`M${at(3)} ${trunk - 10}H${at(4)}L${at(4) + bend} ${releaseLane - 9}H${at(5) - 3}`, 'B waits', releaseLane + 9),
  ];
}

function githubFlow(top) {
  const [main, branches] = [top + 34, top + 64];
  return [
    title(top, 'GitHub Flow', 'B: one merge, deployed at once. The release days do not hold it.'),
    releaseDays.map((d) => line(at(d), top + 10, at(d), branches, 'ghost')),
    longLived(main, 'main'),
    lane(branches, 'branches'),
    changesOn(main, branches),
    changes.map(([, , to]) => release(at(to), main - 6, 18)),
  ];
}

function gitlabFlow(top) {
  const [production, main, branches] = [top + 30, top + 62, top + 92];
  return [
    title(top, 'GitLab Flow, production branch', 'B: merged into main, later merged into production', 284),
    releaseLines(top + 10, branches),
    longLived(production, 'production'),
    longLived(main, 'main'),
    lane(branches, 'branches'),
    changesOn(main, branches),
    releaseDays.map((d) => [
      branchLine(at(d) - bend * 1.5, main, at(d), production),
      merge(at(d), production),
      release(at(d), production - 7, 18),
    ]),
    waits(`M${at(3)} ${main - 10}H${at(5) - bend * 1.5}L${at(5) - 6} ${production + 7}`, 'B waits', main - 16),
  ];
}

function gitFlow(top) {
  const [master, releaseLane, develop, features] = [top + 30, top + 62, top + 94, top + 124];
  return [
    title(top, 'Git Flow', 'B: into develop, a release branch, then master (and back to develop)'),
    releaseLines(top + 10, features),
    longLived(master, 'master'),
    lane(releaseLane, 'release'),
    longLived(develop, 'develop'),
    lane(features, 'features'),
    changesOn(develop, features),
    releaseDays.map((d) => [
      branchLine(at(d - 1), develop, at(d - 1) + bend, releaseLane),
      line(at(d - 1) + bend, releaseLane, at(d) - bend, releaseLane, 'work'),
      branchLine(at(d) - bend, releaseLane, at(d), master),
      branchLine(at(d) - bend, releaseLane, at(d) + 8, develop),
      merge(at(d), master),
      merge(at(d) + 8, develop),
      release(at(d), master - 7, 18),
    ]),
    waits(`M${at(3)} ${develop - 10}H${at(4)}L${at(4) + bend} ${releaseLane - 9}H${at(5) - bend}L${at(5) - 4} ${master + 7}`, 'B waits', releaseLane + 9),
  ];
}

export default {
  file: 'compare/branching-models.svg',
  title: 'Four branching models with the same three changes and the same two release days: the places each change passes on the way to users',
  shows: ['time', 'branch-merge'],
  height: 648,
  body: () => [
    text(20, 24, 'The same work and the same release days. What differs is the way to users.', { cls: 'strong' }),
    text(20, 44, 'Schematic, invented days. A, B and C are ready on days 1.5, 3 and 7.', { cls: 'note' }),
    text(20, 62, 'Upright lines: the release days, 5 and 10. Flags: users get the changes.', { cls: 'note' }),

    trunkBased(92),
    githubFlow(228),
    gitlabFlow(336),
    gitFlow(472),

    timeAxis(start, 704, 620, ''),
    [0, 3, 5, 7].map((d) => text(at(d), 636, `day ${d}`, { cls: 'note', anchor: d ? 'middle' : 'start' })),
    text(at(10), 636, 'day 10', { cls: 'note', anchor: 'middle' }),
  ],
};
