import { delayArc, event, handoff, line, release, text, timeAxis, timebox } from '../lib/draw.js';

const stakeholders = 120;
const team = 300;
const reviews = [332, 644];
const plannings = [40, 372];

export default {
  file: 'processes/sprint-review.svg',
  title: 'Sprint Review: the team hands the result to stakeholders, and what they learn goes into the next Sprint',
  shows: ['time', 'handoff', 'feedback-delay'],
  height: 440,
  body: () => [
    text(20, 24, 'The result crosses to stakeholders, and what comes back changes the next plan.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Height is who holds the work: stakeholders above, the Scrum Team below.', { cls: 'note' }),

    timebox(plannings[0] - 12, 362, 66, 316),
    timebox(366, 704, 66, 316),
    text(plannings[0] - 4, 84, 'Sprint', { cls: 'note' }),
    text(374, 84, 'next Sprint', { cls: 'note' }),

    text(plannings[0] - 4, stakeholders - 12, 'stakeholders', { cls: 'note' }),
    line(plannings[0], stakeholders, 700, stakeholders, 'axis'),
    text(plannings[0] - 4, team + 52, 'Scrum Team', { cls: 'note' }),
    line(plannings[0], team, 700, team, 'work'),

    delayArc(plannings[0], reviews[0], team - 8, 56),
    text(150, 206, 'planned, then judged', { cls: 'on-loop' }),

    plannings.map((x) => event(x, team)),
    reviews.map((x) => [event(x, team), event(x, stakeholders)]),
    reviews.map((x) => handoff(x, team - 8, x, stakeholders + 8)),
    handoff(reviews[0] + 4, stakeholders + 7, plannings[1] - 2, team - 8),

    text(reviews[0] - 8, 162, 'result', { cls: 'note', anchor: 'end' }),
    text(382, 162, 'feedback and a', { cls: 'note' }),
    text(382, 179, 'changed backlog', { cls: 'note' }),
    text(plannings[0] - 4, team + 24, 'Planning', { cls: 'note' }),
    text(reviews[0], team + 24, 'Review', { cls: 'note', anchor: 'middle' }),
    text(reviews[1], team + 24, 'Review', { cls: 'note', anchor: 'middle' }),

    [232, 544].map((x) => release(x, team, 48)),
    text(195, team + 72, 'done work may be released before the Review', { cls: 'on-done', anchor: 'middle' }),

    timeAxis(20, 704, 412),
  ],
};
