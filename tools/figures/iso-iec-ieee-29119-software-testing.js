import { commit, event, handoff, line, text, timeAxis, timebox } from '../lib/draw.js';

const left = 170;
const right = 700;
const organization = 112;
const project = 214;
const testing = 326;

const cycles = [[270, 362], [404, 496], [538, 630]];

const down = (x, y1, y2) => handoff(x, y1 + 8, x, y2 - 8);
const up = (x, y1, y2) => handoff(x, y1 - 8, x, y2 + 8);

export default {
  file: 'processes/iso-iec-ieee-29119-software-testing.svg',
  title: 'The three layers of test processes on one time axis: organizational policy and strategy, a project that plans and controls, and repeated dynamic test cycles',
  shows: ['time', 'abstraction-level', 'handoff'],
  height: 440,
  body: () => [
    text(20, 24, 'Policy comes down from the organization. Measures and feedback go back up.', { cls: 'strong' }),
    text(20, 44, "Schematic, after Reid's account of ISO/IEC/IEEE 29119-2:2013. Widths are not durations.", { cls: 'note' }),

    text(20, organization - 2, 'Organization', { cls: 'strong' }),
    text(20, organization + 16, 'one process', { cls: 'note' }),
    text(20, project - 2, 'Project', { cls: 'strong' }),
    text(20, project + 16, 'test management', { cls: 'note' }),
    text(20, testing - 2, 'Testing', { cls: 'strong' }),
    text(20, testing + 16, 'dynamic processes', { cls: 'note' }),

    text(left, organization - 18, 'test policy and test strategy, shared across projects'),
    line(left, organization, right, organization, 'work'),
    commit(left, organization),

    cycles.map(([from, to]) => timebox(from, to, testing - 22, 44)),
    line(230, project, 640, project, 'work'),
    event(230, project),
    event(640, project),
    text(222, project - 14, 'test plan', { anchor: 'end' }),
    text(436, project - 14, 'monitor and control', { anchor: 'middle' }),
    text(640, project - 14, 'completion report', { anchor: 'middle' }),

    down(230, organization, project),
    text(240, 168, 'policy, strategy'),
    up(540, project, organization),
    text(530, 168, 'feedback', { anchor: 'end' }),

    cycles.map(([from, to]) => [
      line(from, testing, to, testing, 'work'),
      event(from, testing),
      down(from + 20, project, testing),
      up(to - 20, testing, project),
    ]),
    text(282, 276, 'plan,', { anchor: 'end' }),
    text(282, 293, 'directives', { anchor: 'end' }),
    text(350, 276, 'measures'),

    text(left, testing + 46, 'Testing: design tests, set up the environment, run them, report any incidents.', { cls: 'note' }),

    timeAxis(left, right, 408),
  ],
};
