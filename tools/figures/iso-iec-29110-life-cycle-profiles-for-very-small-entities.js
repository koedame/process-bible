import { branchLine, delayArc, event, line, merge, text, timeAxis } from '../lib/draw.js';

const customer = 100;
const management = 214;
const software = 300;
const [ordered, planned, delivered, accepted] = [150, 230, 580, 680];
const assessed = [330, 430, 530];

export default {
  file: 'processes/iso-iec-29110-life-cycle-profiles-for-very-small-entities.svg',
  title: 'The software Basic profile of ISO/IEC 29110: project management runs from the statement of work to acceptance, and assesses progress against the plan while software implementation works',
  shows: ['time', 'feedback-delay', 'branch-merge'],
  height: 390,
  body: () => [
    text(20, 24, 'While the software is built, progress is checked against the plan.', { cls: 'strong' }),
    text(20, 44, 'Software Basic profile. Schematic: the number of checks and all widths are invented.', { cls: 'note' }),

    text(20, customer + 5, 'Customer'),
    line(ordered, customer, accepted, customer, 'ghost'),
    event(ordered, customer),
    event(accepted, customer),
    text(ordered, customer - 16, 'statement of work', { cls: 'note', anchor: 'middle' }),
    text(accepted, customer - 16, 'acceptance', { cls: 'note', anchor: 'middle' }),

    text(20, management - 4, 'Project'),
    text(20, management + 13, 'management', { cls: 'note' }),
    branchLine(ordered, customer, planned, management),
    line(planned, management, delivered, management, 'work'),
    branchLine(delivered, management, accepted, customer),
    event(planned, management),
    text(planned, management + 22, 'plan', { cls: 'note', anchor: 'middle' }),
    assessed.map((x) => [delayArc(planned, x, management - 8, 22 + (x - planned) * 0.1), event(x, management)]),
    text(430, 140, 'progress assessed against the plan', { cls: 'on-loop', anchor: 'middle' }),

    text(20, software - 4, 'Software'),
    text(20, software + 13, 'implementation', { cls: 'note' }),
    branchLine(planned, management, 290, software),
    line(290, software, 520, software, 'work'),
    branchLine(520, software, delivered, management),
    merge(delivered, management),
    text(405, software + 24, 'builds the software', { cls: 'note', anchor: 'middle' }),
    text(delivered + 8, management + 22, 'delivery and', { cls: 'note' }),
    text(delivered + 8, management + 39, 'closure', { cls: 'note' }),

    timeAxis(20, 704, 364),
  ],
};
