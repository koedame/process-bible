import { branchLine, commit, line, merge, release, span, text, timeAxis } from '../../../../tools/lib/draw.js';
import { cited } from './cited.js';
import { heading, wrap } from './layout.js';

const START = 168;
const END = 694;
const DAYS = 15;
const x = (day) => START + (day * (END - START)) / DAYS;

const feature = (lane, from, to) => [
  branchLine(x(from), from.lane ?? lane.from, x(from + 0.7), lane.on),
  line(x(from + 0.7), lane.on, x(to - 0.7), lane.on, 'work'),
  branchLine(x(to - 0.7), lane.on, x(to), lane.back ?? lane.from),
  commit(x(from + 1), lane.on),
  commit(x(to - 1), lane.on),
  merge(x(to), lane.back ?? lane.from),
];

const hotfix = (from, lane, to, day = 8) => [
  branchLine(x(day), from, x(day + 0.4), lane, 'urgent'),
  line(x(day + 0.4), lane, x(day + 0.6), lane, 'urgent'),
  branchLine(x(day + 0.6), lane, x(day + 1), to, 'urgent'),
  merge(x(day + 1), to),
];

export const STRATEGIES = [
  {
    id: 'feature-branch-workflow',
    rule: 'One branch per feature. It joins the shared line when the feature is done.',
    lanes: ['main', 'feature'],
    apart: { days: [1, 7], said: 'apart 6 days' },
    released: null,
    note: 'The page gives no rule for releases or urgent fixes.',
    quotes: ['a developer starts a branch for each new feature, does the whole of it there'],
    draw: ([main, work]) => [line(x(0), main, x(DAYS), main, 'work'), feature({ from: main, on: work }, 1, 7)],
  },
  {
    id: 'github-flow',
    rule: 'Branch from main, open a pull request, merge, deploy at once (2011 rules).',
    lanes: ['main', 'fix', 'feature'],
    apart: { days: [1, 7], said: 'apart 6 days' },
    released: { days: [7, 7], said: 'users get it on merge' },
    quotes: ['The 2011 rules are these:', 'For new work, create a branch off `master`', 'Once it is merged and pushed, deploy immediately.'],
    draw: ([main, fix, work]) => [
      line(x(0), main, x(DAYS), main, 'work'),
      feature({ from: main, on: work }, 1, 7),
      hotfix(main, fix, main),
      release(x(7), main - 6, 18),
      release(x(9), main - 6, 18),
    ],
  },
  {
    id: 'gitlab-flow',
    rule: 'Merge into main, then promote main to pre-production and on to production.',
    lanes: ['production', 'pre-production', 'main', 'fix', 'feature'],
    apart: { days: [1, 7], said: 'apart 6 days' },
    released: { days: [7, 11], said: '4 days more' },
    quotes: ['work merged after a promotion waits for the next one', 'it is common to merge the feature branch into `master` first'],
    draw: ([production, staging, main, fix, work]) => [
      [production, staging, main].map((lane) => line(x(0), lane, x(DAYS), lane, 'work')),
      feature({ from: main, on: work }, 1, 7),
      hotfix(main, fix, main),
      branchLine(x(7.4), main, x(8), staging),
      branchLine(x(10.4), staging, x(11), production),
      branchLine(x(11.4), main, x(12), staging),
      branchLine(x(12.4), staging, x(13), production),
      [8, 12].map((day) => merge(x(day), staging)),
      [11, 13].map((day) => [merge(x(day), production), release(x(day), production - 6, 18)]),
    ],
  },
  {
    id: 'git-flow',
    rule: 'Features collect on develop. A release branch takes them to master.',
    lanes: ['master', 'hotfix', 'release', 'develop', 'feature'],
    apart: { days: [1, 7], said: 'apart 6 days' },
    released: { days: [7, 13], said: '6 days more' },
    quotes: ['The rules are these:', '| `release-*` | `develop` | `master` and `develop` |', '| `hotfix-*` | `master` | `master` and `develop` |'],
    draw: ([master, hot, rel, develop, work]) => [
      [master, develop].map((lane) => line(x(0), lane, x(DAYS), lane, 'work')),
      feature({ from: develop, on: work }, 1, 7),
      hotfix(master, hot, master),
      branchLine(x(8.6), hot, x(9.4), develop, 'urgent'),
      merge(x(9.4), develop),
      release(x(9), master - 6, 18),
      branchLine(x(11), develop, x(11.5), rel),
      line(x(11.5), rel, x(12.5), rel, 'work'),
      branchLine(x(12.5), rel, x(13), master),
      branchLine(x(12.5), rel, x(13.6), develop),
      merge(x(13), master),
      merge(x(13.6), develop),
      release(x(13), master - 6, 18),
    ],
  },
  {
    id: 'trunk-based-development',
    rule: 'Branches last two days at most. Unfinished work is hidden behind a toggle.',
    lanes: ['release', 'trunk', 'branches'],
    apart: { days: [1, 3], said: 'never apart more than 2 days' },
    released: { days: [7, 7.5], said: 'until a release is cut' },
    quotes: ['a couple of days at most', 'fixed on the trunk, then cherry-picked to the release branch', 'hidden with feature flags or built behind an abstraction'],
    draw: ([rel, trunk, work]) => [
      line(x(0), trunk, x(DAYS), trunk, 'work'),
      [[1, 2.8], [3.1, 4.9], [5.2, 7]].map(([from, to]) => [
        branchLine(x(from), trunk, x(from + 0.5), work),
        line(x(from + 0.5), work, x(to - 0.5), work, 'work'),
        branchLine(x(to - 0.5), work, x(to), trunk),
        commit(x((from + to) / 2), work),
        merge(x(to), trunk),
      ]),
      branchLine(x(7.2), trunk, x(7.7), rel),
      line(x(7.7), rel, x(11), rel, 'work'),
      release(x(7.9), rel - 6, 18),
      commit(x(8.8), trunk),
      branchLine(x(8.8), trunk, x(9.4), rel, 'ghost'),
      commit(x(9.4), rel),
      release(x(9.6), rel - 6, 18),
    ],
  },
  {
    id: 'release-flow',
    rule: 'Merge short branches into main. Cut and deploy a release branch each sprint.',
    lanes: ['releases/N', 'releases/N-1', 'main', 'topic'],
    apart: { days: [1, 7], said: 'apart 6 days' },
    released: { days: [7, 10.8], said: 'to the sprint’s end' },
    note: 'The page asks to keep topic branches short; six days is the same work as above.',
    quotes: ['| `releases/M129` | `main`, at the end of sprint 129 |', 'A change merged early in a sprint waits for that sprint\'s end.', 'Keep topic branches short'],
    draw: ([next, running, main, work]) => [
      line(x(0), main, x(DAYS), main, 'work'),
      line(x(0), running, x(10), running, 'work'),
      feature({ from: main, on: work }, 1, 7),
      commit(x(8.6), main),
      branchLine(x(8.6), main, x(9.2), running, 'ghost'),
      commit(x(9.2), running),
      release(x(9.2), running - 6, 18),
      branchLine(x(10), main, x(10.6), next),
      line(x(10.6), next, x(DAYS), next, 'work'),
      release(x(10.8), next - 6, 18),
    ],
  },
];

export const strategies = (data) =>
  STRATEGIES.map((strategy) => {
    const found = strategy.quotes.map((quote) => cited(data, strategy.id, quote));
    const sources = [...new Map(found.flatMap((f) => f.sources).map((s) => [s.key, s])).values()];
    return { ...strategy, page: found[0].page, sources };
  });

const GAP = 24;

export function branchingFigure(data) {
  const top = heading('The same work under six branching strategies, on one time axis', [
    'Schematic. Six working days of work start on day 1; an urgent fix turns up on day 8.',
    'Red is the urgent fix. A pennant marks a release. A dashed curve copies a fix over.',
  ]);
  const body = [...top.body];
  const days = (at) => [0, 5, 10].map((day) => [line(x(day), at - 4, x(day), at + 4, 'axis'), text(x(day), at + 20, String(day), { cls: 'note', anchor: 'middle' })]);
  let y = top.bottom + 16;
  const marks = [timeAxis(START, 704, y + 6, 'working days'), days(y + 6)];
  y += 36;
  for (const strategy of strategies(data)) {
    marks.push(line(20, y, 700, y, 'measure'));
    marks.push(text(20, y + 22, strategy.page.data.title, { cls: 'strong' }));
    const rule = wrap(strategy.rule, 96);
    marks.push(rule.map((value, i) => text(20, y + 41 + i * 17, value, { cls: 'note' })));
    y += 41 + rule.length * 17 + 14;
    const lanes = strategy.lanes.map((name, i) => y + i * GAP);
    marks.push(strategy.lanes.map((name, i) => text(20, lanes[i] + 4, name, { cls: 'note' })));
    marks.push(strategy.draw(lanes));
    y = lanes.at(-1) + 20;
    const { apart, released } = strategy;
    marks.push(span(x(apart.days[0]), x(apart.days[1]), y), text(x(apart.days[1]) + 8, y + 5, apart.said, { cls: 'note' }));
    if (released) {
      y += 20;
      const [from, to] = released.days;
      marks.push(to > from ? line(x(from), y, x(to), y, 'wait') : [], text(x(from) + (to > from ? 0 : 8), y + (to > from ? 18 : 5), to > from ? `merged, waiting: ${released.said}` : released.said, { cls: 'on-wait' }));
      y += to > from ? 20 : 0;
    }
    if (strategy.note) {
      y += 22;
      marks.push(text(20, y + 4, strategy.note, { cls: 'note' }));
    }
    y += 20;
  }
  body.push(marks, timeAxis(START, 704, y + 16, 'working days'), days(y + 16));
  return { title: 'Six branching strategies with the same work on one time axis', shows: ['time', 'branch-merge'], height: y + 48, body };
}
