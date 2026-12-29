import { branchLine, commit, event, gate, merge, returnArc, text, timeAxis, timebox } from '../lib/draw.js';

const lanes = [200, 250, 300];
const joined = 360;
const start = 170;
const review = 640;
const days = [284, 404, 524];

export default {
  file: 'processes/nexus.svg',
  title: 'Nexus: teams frequently integrate their work during the Sprint, and a daily check feeds back to them',
  shows: ['time', 'feedback-delay', 'divergence-convergence'],
  height: 480,
  body: () => [
    text(20, 24, 'Integration trouble goes back to the teams the same day.', { cls: 'strong' }),
    text(20, 44, 'Schematic of one Sprint; how often and when teams integrate is illustrative.', { cls: 'note' }),

    timebox(start, review, 128, 252),
    text(20, 115, 'Nexus Daily Scrum'),
    days.map((x) => [event(x, 110), returnArc(x, x + 32, 116, 6, { endY: 190 })]),

    branchLine(start, joined, review, joined, 'done'),
    lanes.map((y, i) => [
      text(20, y + 5, `Scrum Team ${i + 1}`),
      branchLine(start, y, review, y, 'work'),
      [200, 320, 440, 560].map((x) => x + i * 18).map((x) => [commit(x, y), branchLine(x, y, x + 36, joined, 'work'), merge(x + 36, joined)]),
    ]),

    text(20, joined + 5, 'Integrated Increment'),
    event(start, joined),
    gate(review, joined - 14, 28),
    text(review + 10, joined + 34, 'Nexus Sprint Review', { cls: 'note', anchor: 'end' }),
    text(start, joined + 34, 'Nexus Sprint Planning', { cls: 'note', anchor: 'middle' }),

    text(405, joined + 56, 'teams frequently integrate into a common environment', { cls: 'on-done', anchor: 'middle' }),

    timeAxis(20, 704, 448),
  ],
};
