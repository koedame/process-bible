import { branchLine, commit, gate, line, merge, reject, release, text, timeAxis } from '../lib/draw.js';

const start = 150;
const day = 68;
const at = (d) => start + day * d;

const passed = [1, 2, 4, 5];
const defective = 4;
const failed = 3;
const releases = [{ on: 3, carries: [1, 2] }, { on: 6.5, carries: [4, 5] }];

const panel = (top) => ({ top, users: top + 40, ready: top + 92, committed: top + 140 });
const delivery = panel(82);
const deployment = panel(266);

const cls = (d) => (d === defective ? 'urgent' : 'work');

const lanes = ({ top, users, ready, committed }, name) => [
  text(20, top + 4, name, { cls: 'strong' }),
  text(20, users + 4, 'users'),
  text(20, ready + 4, 'passed tests'),
  text(20, committed + 4, 'commit'),
  line(start, users, at(8), users, 'axis'),
  line(start, ready, at(8), ready, 'axis'),
];

const tested = ({ ready, committed }) => [
  passed.map((d) => [commit(at(d - 0.6), committed), branchLine(at(d - 0.6), committed, at(d), ready, cls(d)), merge(at(d), ready)]),
  commit(at(failed - 0.6), committed),
  branchLine(at(failed - 0.6), committed, at(failed), ready + 24, 'work'),
  reject(at(failed), ready + 24, 6),
];

export default {
  file: 'compare/continuous-delivery-vs-continuous-deployment.svg',
  title: 'Continuous Delivery and Continuous Deployment given the same five changes: when each reaches users, and how many arrive together',
  shows: ['time', 'gate'],
  height: 476,
  body: () => [
    text(20, 24, 'Delivery can hold a tested change. Deployment sends it on at once.', { cls: 'strong' }),
    text(20, 44, 'Schematic, invented days. Cross: fails the tests. Red: a defect the tests miss.', { cls: 'note' }),

    lanes(delivery, 'Continuous Delivery'),
    tested(delivery),
    releases.map(({ on, carries }) => [
      [...carries].reverse().map((d) => line(at(d) + 6, delivery.ready, at(on), delivery.ready, cls(d))),
      line(at(on), delivery.ready, at(on), delivery.users, cls(carries[0])),
      gate(at(on), delivery.ready - 38, 24),
      release(at(on), delivery.users),
      text(at(on) + 20, delivery.users - 10, `${carries.length} changes`, { cls: 'on-done' }),
    ]),
    text(at(3) - 12, delivery.ready - 22, 'a person releases', { cls: 'note', anchor: 'end' }),
    text(at(6.5) - 14, delivery.ready - 34, 'day 6.5: two suspects', { cls: 'on-urgent', anchor: 'end' }),
    text(at(6.5) - 14, delivery.ready - 10, 'ready, waiting for release', { cls: 'on-wait', anchor: 'end' }),

    lanes(deployment, 'Continuous Deployment'),
    tested(deployment),
    passed.map((d) => [
      line(at(d), deployment.ready - 6, at(d), deployment.users, cls(d)),
      release(at(d), deployment.users),
    ]),
    text(at(5) + 16, deployment.users + 24, 'red, day 4: one suspect', { cls: 'on-urgent' }),

    timeAxis(start, 704, 438, ''),
    [1, 2, 3, 4, 5, 6, 7].map((d) => text(at(d), 456, `day ${d}`, { cls: 'note', anchor: 'middle' })),
  ],
};
