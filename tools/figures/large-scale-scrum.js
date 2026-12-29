import { branchLine, commit, delayArc, event, merge, text, timeAxis, timebox } from '../lib/draw.js';

const trunk = 330;
const lanes = [140, 190, 240];
const start = 160;
const review = 560;
const retro = 650;
const points = [[240, 390, 530], [270, 420], [310, 460]];

export default {
  file: 'processes/large-scale-scrum.svg',
  title: 'Large-Scale Scrum: several teams share one Sprint and integrate into one trunk all the way through',
  shows: ['time', 'feedback-delay', 'branch-merge'],
  height: 440,
  body: () => [
    text(20, 24, 'One Sprint for all teams; breakage shows long before the Review.', { cls: 'strong' }),
    text(20, 44, 'Schematic of one Sprint. A small dot is a change; a ring is where it joins the trunk.', { cls: 'note' }),

    timebox(start, review, 100, 250),
    text(start + 8, 118, 'one Sprint, one Product Backlog', { cls: 'note' }),

    lanes.map((y, i) => [
      text(20, y + 5, `feature team ${i + 1}`),
      points[i].map((x) => [branchLine(x - 40, y, x, trunk, 'work'), commit(x - 40, y), merge(x, trunk)]),
    ]),

    text(20, trunk + 5, 'shared trunk'),
    branchLine(start, trunk, 690, trunk, 'done'),

    delayArc(start, review, 92, 20),
    text(360, 62, 'the whole product is judged at the Review', { cls: 'on-loop strong', anchor: 'middle' }),

    event(start, trunk),
    event(review, trunk),
    event(retro, trunk),
    text(start, trunk + 36, 'Sprint Planning', { cls: 'note', anchor: 'middle' }),
    text(review, trunk + 36, 'common Review', { cls: 'note', anchor: 'middle' }),
    text(704, trunk + 56, 'Overall Retrospective', { cls: 'note', anchor: 'end' }),

    timeAxis(20, 704, 408),
  ],
};
