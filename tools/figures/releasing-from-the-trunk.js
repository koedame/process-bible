import { branchLine, commit, gate, line, merge, path, reject, release, span, text, timeAxis } from '../lib/draw.js';

const start = 150;
const day = 52;
const at = (d) => start + day * d;
const bend = 20;

const pieces = [[0.3, 2], [2.4, 4], [5.3, 7]];
const fix = [2.6, 4];

const panel = (top) => ({ top, users: top + 48, fixes: top + 90, trunk: top + 122, feature: top + 154 });
const without = panel(82);
const withSwitch = panel(290);

const change = ([from, to], trunk, lane) => [
  branchLine(at(from), trunk, at(from) + bend, lane),
  line(at(from) + bend, lane, at(to) - bend, lane, 'work'),
  branchLine(at(to) - bend, lane, at(to), trunk),
  commit((at(from) + at(to)) / 2, lane),
  merge(at(to), trunk),
];

const lanes = ({ top, users, fixes, trunk, feature }, name) => [
  text(20, top + 4, name, { cls: 'strong' }),
  text(20, users + 4, 'users'),
  text(20, fixes + 4, 'a fix', { cls: 'note' }),
  text(20, trunk + 4, 'trunk'),
  text(20, feature + 4, 'a big feature,', { cls: 'note' }),
  text(20, feature + 21, 'in three pieces', { cls: 'note' }),
  line(start, users, at(10), users, 'axis'),
  line(start, trunk, at(10), trunk, 'work'),
  change(fix, trunk, fixes),
  pieces.map((p) => change(p, trunk, feature)),
];

const releaseOn = (d, { users, trunk }) => [
  line(at(d), trunk, at(d), users, 'done'),
  gate(at(d), users + 10, 22),
  release(at(d), users),
];

export default {
  file: 'combine/releasing-from-the-trunk.svg',
  title: 'The same fix and the same big feature on one trunk, released without and with a feature toggle',
  shows: ['time', 'branch-merge', 'gate'],
  height: 544,
  body: () => [
    text(20, 24, 'A half-built feature holds back the fix, unless a switch keeps it off.', { cls: 'strong' }),
    text(20, 44, 'Schematic, invented days. The business wants the fix released on day 5.', { cls: 'note' }),

    lanes(without, 'Trunk and delivery, no switch'),
    path(`M${at(4) + 4} ${without.trunk - 9}H${at(7) - 6}`, 'wait'),
    text(at(6), without.trunk - 16, 'the fix waits', { cls: 'on-wait', anchor: 'middle' }),
    line(at(5), without.users, at(5), without.users + 34, 'ghost'),
    reject(at(5), without.users, 6),
    text(at(5) - 10, without.users - 8, 'day 5: no release', { cls: 'note', anchor: 'end' }),
    releaseOn(7, without),
    text(at(7) + 18, without.users - 8, 'day 7: fix and feature', { cls: 'on-done' }),

    lanes(withSwitch, 'With a feature toggle'),
    releaseOn(5, withSwitch),
    text(at(5) - 8, withSwitch.users - 8, 'day 5: the fix', { cls: 'on-done', anchor: 'end' }),
    line(at(5) + 4, withSwitch.users - 1, at(8), withSwitch.users - 1, 'ghost'),
    text(at(5) + 12, withSwitch.users + 18, 'deployed, off', { cls: 'note' }),
    release(at(8), withSwitch.users),
    text(at(8) + 18, withSwitch.users - 8, 'day 8: switched on', { cls: 'on-done' }),

    span(at(0.5), at(9.6), withSwitch.feature + 24),
    reject(at(9.6), withSwitch.feature + 24, 6),
    text((at(0.5) + at(9.6)) / 2, withSwitch.feature + 44, 'the switch exists: test the feature off and on, then delete it', { cls: 'note', anchor: 'middle' }),

    timeAxis(start, 704, 516, ''),
    [1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => text(at(d), 534, `day ${d}`, { cls: 'note', anchor: 'middle' })),
  ],
};
