import { commit, delayArc, event, gate, handoff, line, polygon, release, text, timeAxis } from '../lib/draw.js';

const columns = [
  ['CatalogueID', 270],
  ['Name', 370],
  ['Price', 450],
  ['Manufacturer', 550],
  ['InStock', 660],
];
const rows = [
  ['internal marketing app', 116, [true, true, true, true, false]],
  ['reseller web app', 142, [true, true, true, false, false]],
];

const consumer = 276;
const provider = 332;
const without = 446;

const middle = (x, y, content, cls = '') => text(x, y, content, { cls, anchor: 'middle' });
const defect = (x, y) => polygon([[x, y - 9], [x + 9, y], [x, y + 9], [x - 9, y]], 'urgent-fill');

export default {
  file: 'processes/consumer-driven-contract-testing.svg',
  title: 'Consumer-Driven Contract Testing: what consumers read becomes what the provider must keep, checked in the provider build before release',
  shows: ['time', 'feedback-delay', 'gate', 'handoff'],
  height: 540,
  body: () => [
    text(20, 22, 'What consumers read is what the provider must keep,', { cls: 'strong' }),
    text(20, 40, 'and it is checked before release.', { cls: 'strong' }),
    text(20, 58, "Schematic. Fields: Robinson's 2006 example. Free to go if consumers check only what they read.", { cls: 'note' }),

    text(20, 86, 'field of a search result', { cls: 'note' }),
    columns.map(([name, x]) => middle(x, 86, name)),
    line(20, 96, 700, 96, 'axis'),
    rows.map(([name, y, reads]) => [
      text(20, y, name),
      reads.map((yes, i) => middle(columns[i][1], y, yes ? 'reads' : '-', yes ? '' : 'note')),
    ]),
    line(20, 154, 700, 154, 'measure'),
    text(20, 176, 'provider must keep', { cls: 'strong' }),
    columns.slice(0, 4).map(([, x]) => middle(x, 176, 'keep')),
    middle(660, 176, 'free to go', 'on-done'),

    text(20, 222, 'With contracts: a change that drops a field a consumer reads', { cls: 'strong' }),
    text(20, consumer + 4, 'consumer'),
    line(110, consumer, 700, consumer, 'work'),
    text(20, provider + 4, 'provider'),
    line(110, provider, 700, provider, 'work'),
    event(160, consumer),
    middle(160, consumer - 14, 'test writes contract'),
    handoff(166, consumer + 5, 232, provider - 5),
    commit(330, provider),
    middle(330, provider + 24, 'change'),
    delayArc(330, 424, provider - 12, 28),
    gate(430, provider - 20, 40),
    text(442, provider - 12, 'provider build replays every contract:', { cls: 'note' }),
    text(442, provider + 24, 'a broken one stops it here', { cls: 'note' }),

    text(20, 390, 'Without them, in our picture: the same change', { cls: 'strong' }),
    text(20, without + 4, 'provider'),
    line(110, without, 700, without, 'work'),
    commit(330, without),
    middle(330, without + 24, 'change'),
    release(430, without),
    middle(430, without + 24, 'release'),
    delayArc(330, 636, without - 24, 30),
    defect(640, without),
    middle(624, without + 24, 'a consumer breaks'),

    timeAxis(110, 690, 508),
  ],
};
