import { branchLine, commit, event, line, merge, returnArc, text, timeAxis } from '../lib/draw.js';

const [work, pattern, vision] = [322, 222, 126];
const users = [work - 34, work, work + 34];
const [visit, together, idea, story, structure, mockup] = [96, 250, 348, 442, 536, 648];

const step = (x, y, number, name, dy = -30) => [text(x, y + dy, number, { cls: 'strong', anchor: 'middle' }), text(x, y + dy + 16, name, { cls: 'note', anchor: 'middle' })];

export default {
  file: 'processes/contextual-design.svg',
  title: 'Contextual Design (1998 version): from observed work up to patterns and a vision, then back down to mock-ups tested with users',
  shows: ['time', 'abstraction-level', 'branch-merge'],
  height: 500,
  body: () => [
    text(20, 24, 'Higher means further from one user’s work: the team climbs, then comes back down.', { cls: 'strong' }),
    text(20, 42, 'Schematic of the six steps of the 1998 version. Three users stand for several.', { cls: 'note' }),

    text(20, vision + 5, 'a new way of working', { cls: 'on-work' }),
    text(20, pattern + 5, 'patterns across users', { cls: 'on-work' }),
    text(20, work - 58, 'each user’s own work', { cls: 'on-work' }),

    users.map((y) => [line(40, y, visit + 50, y, 'work'), event(visit, y), commit(visit + 50, y), branchLine(visit + 50, y, together, pattern)]),
    merge(together, pattern),
    branchLine(together, pattern, idea, vision),
    branchLine(idea, vision, story, (vision + pattern) / 2),
    branchLine(story, (vision + pattern) / 2, structure, pattern),
    branchLine(structure, pattern, mockup, work),
    line(mockup, work, 690, work, 'work'),
    commit(idea, vision),
    commit(story, (vision + pattern) / 2),
    commit(structure, pattern),
    event(mockup, work),

    step(together - 20, pattern, '3', 'consolidate'),
    step(idea, vision, '4', 'redesign: vision'),
    step(story + 14, (vision + pattern) / 2, '', 'storyboards', -26),
    step(structure + 36, pattern, '5', 'user environment', -30),
    step(mockup, work, '6', 'mock-ups tested', 30),

    text(140, work + 66, '1  interview at work', { anchor: 'middle' }),
    text(140, work + 84, '2  the team models each visit', { cls: 'note', anchor: 'middle' }),

    returnArc(mockup, together + 30, work + 58, -62, { optional: true }),
    text(450, work + 138, 'tests with users can change the mock-up, the design or the models', { cls: 'on-loop', anchor: 'middle' }),

    timeAxis(20, 704, 476),
  ],
};
