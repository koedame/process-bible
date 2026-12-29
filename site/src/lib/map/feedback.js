import { arrowHead, delayArc, line, span, text } from '../../../../tools/lib/draw.js';
import { cited } from './cited.js';
import { heading, wrap } from './layout.js';

export const LOOPS = [
  { id: 'daily-scrum', what: 'the plan for the day', said: '1 working day', days: [1], quote: 'at the same time and place on every working day of a Sprint' },
  { id: 'trunk-based-development', what: 'a branch, until it joins the trunk', said: '2 days at most', days: [2], quote: 'a couple of days at most' },
  { id: 'design-sprint', what: 'Monday’s questions, by customers', said: 'by Friday', days: [4], quote: 'Friday: interview five customers' },
  { id: 'continuous-discovery', what: 'ideas, with customers', said: 'every week', days: [7], quote: 'weekly touch points with customers' },
  { id: 'feature-driven-development', what: 'a feature, until it joins the build', said: '2 weeks at most', days: [14], quote: 'Two weeks is the upper limit for one feature' },
  { id: 'planning-game', what: 'the stories picked for an iteration', said: '1 to 3 weeks', days: [7, 21], quote: 'iteration of one to three weeks' },
  { id: 'release-flow', what: 'a change, until users have it', said: 'up to 3 weeks', days: [21], quote: 'could take up to the three-week sprint to reach production' },
  { id: 'sprint', what: 'the Increment, at the Sprint Review', said: '1 month or less', days: [30], quote: 'A Sprint is a period of fixed length, one month or less' },
  { id: 'shape-up', what: 'a bet on one project', said: '6 weeks at most', days: [42], quote: 'A bet is capped at six weeks' },
  { id: 'adaptive-software-development', what: 'the plan for a cycle', said: '4 to 8 weeks', days: [28, 56], quote: 'cycles typically last four to eight weeks' },
  { id: 'crystal', what: 'software delivered to users', said: '1 to 2 months', days: [30, 61], quote: 'a delivery to users every month or two' },
  { id: 'okr', what: 'an objective and its key results', said: 'a quarter', days: [91], quote: 'A quarter is typical' },
  { id: 'experience-based-co-design', what: 'a full co-design cycle', said: '9 to 12 months', days: [274, 365], quote: 'A full cycle typically takes 9 to 12 months' },
];

export const loops = (data) =>
  LOOPS.map((loop) => ({ ...loop, ...cited(data, loop.id, loop.quote) })).sort((a, b) => a.days.at(-1) - b.days.at(-1) || a.days[0] - b.days[0]);

const WEEKS = 9;
const START = 272;
const END = 590;
const x = (days) => START + (days * (END - START)) / (WEEKS * 7);

export function feedbackFigure(data) {
  const top = heading('From a day to a year: how long work runs before someone judges it', [
    'One scale for all, in calendar days. The arc runs from the plan to the judgement.',
    'A bar under an arc is the range the page gives. Only pages that state a length are here.',
  ]);
  const body = [...top.body];
  const weeks = Array.from({ length: WEEKS + 1 }, (_, i) => i);
  const labels = (y) => [weeks.map((w) => text(x(w * 7), y, String(w), { cls: 'note', anchor: 'middle' })), text(x(WEEKS * 7) + 14, y, 'weeks', { cls: 'note' })];
  let y = top.bottom + 28;
  body.push(labels(y));
  y += 8;
  const rows = [];
  for (const loop of loops(data)) {
    const names = wrap(loop.page.data.title, 28);
    const what = wrap(loop.what, 34);
    const base = y + 30;
    const top = y;
    rows.push(names.map((value, i) => text(20, y + 21 + i * 17, value)));
    rows.push(what.map((value, i) => text(20, y + 21 + (names.length + i) * 16, value, { cls: 'note' })));
    const longest = loop.days.at(-1);
    if (longest > WEEKS * 7) {
      rows.push(line(START, base, END, base, 'loop optional'), arrowHead(END + 9, base, 0, 'loop-head', 9));
      rows.push(text(END + 16, base + 5, loop.said, { cls: 'on-loop' }));
    } else {
      rows.push(delayArc(START, x(longest), base, 17));
      if (loop.days.length > 1) rows.push(span(x(loop.days[0]), x(longest), base + 8));
      rows.push(text(x(longest) + 10, base + 5, loop.said, { cls: 'on-loop' }));
    }
    y += Math.max(42, (names.length + what.length) * 17 + 12);
    const from = longest > WEEKS * 7 ? END + 16 : x(longest) + 10;
    const to = from + loop.said.length * 8;
    for (const w of weeks) {
      const at = x(w * 7);
      if (at < from - 3 || at > to + 3) rows.push(line(at, top, at, y, 'axis'));
      else rows.push(line(at, top, at, base - 12, 'axis'), line(at, base + 10, at, y, 'axis'));
    }
    rows.push(line(20, y, 700, y, 'axis'));
  }
  body.push(rows, labels(y + 18));
  return { title: 'How long work runs before someone judges it, on one scale', shows: ['time', 'feedback-delay'], height: y + 32, body };
}
