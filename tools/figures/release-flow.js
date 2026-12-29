import { branchLine, commit, handoff, line, merge, release, span, text, timeAxis, timebox } from '../lib/draw.js';

const topic = 100;
const main = 170;
const m129 = 262;
const m130 = 326;

const s129 = 104;
const end129 = 300;
const end130 = 512;

const topics = [[122, 186], [196, 262], [318, 386], [404, 470], [534, 600], [610, 676]];
const fix = 394;

const short = ([from, to]) => [
  branchLine(from, main, from + 20, topic),
  line(from + 20, topic, to - 20, topic, 'work'),
  branchLine(to - 20, topic, to, main),
  commit((from + to) / 2, topic),
  merge(to, main),
];

export default {
  file: 'processes/release-flow.svg',
  title: 'Release Flow: a release branch at the end of each sprint, fixes copied from main',
  shows: ['time', 'branch-merge'],
  height: 436,
  body: () => [
    text(20, 24, 'Release branches leave main and never come back.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Three-week sprints; a fix is needed in sprint 130.', { cls: 'note' }),

    timebox(s129, end129 - 2, 60, 310),
    timebox(end129 + 2, end130 - 2, 60, 310),
    timebox(end130 + 2, 704, 60, 310),
    text(s129 + 8, 76, 'sprint 129', { cls: 'note' }),
    text(end129 + 10, 76, 'sprint 130', { cls: 'note' }),
    text(end130 + 10, 76, 'sprint 131', { cls: 'note' }),

    text(20, topic + 4, 'topic'),
    text(20, main + 4, 'main'),
    text(20, m129 + 4, 'M129'),
    text(20, m130 + 4, 'M130'),

    line(s129, main, 700, main, 'work'),
    topics.map(short),

    span(186, end129, main + 22),
    text((186 + end129) / 2, main + 42, 'waits for release', { cls: 'note', anchor: 'middle' }),

    branchLine(end129, main, end129 + 40, m129),
    line(end129 + 40, m129, end130 + 60, m129, 'work'),
    release(end129 + 48, m129 - 4),
    text(end129 + 68, m129 - 14, 'deploy', { cls: 'on-done' }),

    branchLine(end130, main, end130 + 40, m130),
    line(end130 + 40, m130, 700, m130, 'work'),
    release(end130 + 48, m130 - 4),
    text(end130 + 68, m130 - 14, 'deploy', { cls: 'on-done' }),

    commit(fix + 96, main),
    handoff(fix + 96, main + 8, fix + 108, m129 - 8),
    commit(fix + 110, m129),
    text(fix + 90, m129 - 40, 'cherry-pick', { cls: 'note', anchor: 'end' }),
    text(fix + 122, m129 + 24, 'fix: main first', { cls: 'note', anchor: 'end' }),

    text(end130 + 68, m129 + 24, 'left behind', { cls: 'note' }),

    timeAxis(s129, 704, 400),
  ],
};
