import { branchLine, delayArc, event, gate, line, merge, span, text, timeAxis } from '../lib/draw.js';

const [staff, joint, patients] = [176, 236, 296];
const [start, split, own, meet, fork, rejoin, review] = [50, 76, 330, 420, 450, 636, 668];
const [staffDone, patientsFrom] = [220, 200];
const groups = [-45, -15, 15, 45].map((d) => joint + d);

export default {
  file: 'processes/experience-based-co-design.svg',
  title: 'Experience-Based Co-Design: staff and patients apart, a joint event sets priorities, small co-design groups, then a joint review',
  shows: ['time', 'branch-merge', 'gate', 'feedback-delay'],
  height: 430,
  body: () => [
    text(20, 24, 'Apart to tell what it is like, together to choose, in small groups to design.', { cls: 'strong' }),
    text(20, 42, 'Schematic, not to scale. Six stages from a 2014 paper; the two feedback events from the toolkit.', { cls: 'note' }),
    text(20, 60, 'Four groups stand for typically four to six. Dashed: that side is not yet, or no longer, gathering.', { cls: 'note' }),

    event(start, joint),
    line(start, joint, split, joint, 'work'),
    text(20, joint + 26, '1  set up'),

    branchLine(split, joint, 130, staff),
    line(130, staff, staffDone, staff, 'work'),
    line(staffDone, staff, own, staff, 'ghost'),
    event(own, staff),
    text(130, staff - 32, '2  staff: observed, interviewed'),
    text(own, staff - 14, 'staff feedback event', { cls: 'note', anchor: 'middle' }),

    branchLine(split, joint, 130, patients),
    line(130, patients, patientsFrom, patients, 'ghost'),
    line(patientsFrom, patients, own, patients, 'work'),
    event(own, patients),
    text(200, patients + 40, '3  patients and carers: observed, filmed'),
    text(own, patients + 22, 'patient feedback event', { cls: 'note', anchor: 'middle' }),

    branchLine(own, staff, meet, joint),
    branchLine(own, patients, meet, joint),
    gate(meet, joint - 24, 48),
    text(meet, 96, '4  joint event: trigger film, priorities', { anchor: 'middle' }),
    line(meet, 104, meet, joint - 30, 'ghost'),

    groups.map((y) => [branchLine(meet, joint, fork + 36, y), line(fork + 36, y, rejoin - 30, y, 'work'), branchLine(rejoin - 30, y, review, joint)]),
    text(532, joint + 74, '5  small co-design groups', { anchor: 'middle' }),

    delayArc(meet + 8, review, joint - 40, 62, { endY: joint - 10 }),
    text(565, 112, 'what changed is reviewed', { cls: 'on-loop', anchor: 'middle' }),

    merge(review, joint),
    text(700, joint + 74, '6  review', { anchor: 'end' }),
    text(700, joint + 92, 'and celebrate', { cls: 'note', anchor: 'end' }),

    span(start, review, 370),
    text(357, 390, 'a full cycle typically takes 9 to 12 months', { cls: 'note', anchor: 'middle' }),
    timeAxis(20, 704, 408),
  ],
};
