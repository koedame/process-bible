import { carry, commit, delayArc, event, gate, line, span, text, timeAxis } from '../lib/draw.js';

const asked = 140;
const codeStarts = 330;
const codeEnds = 570;
const vibe = 160;
const spec = 290;
const agentic = 420;

const name = (y, first, second) => [text(16, y - 2, first, { cls: 'strong' }), second ? text(16, y + 16, second, { cls: 'strong' }) : []];
const check = (x, y, label) => [gate(x, y - 16, 32), text(x, y + 34, label, { cls: 'note', anchor: 'middle' })];
const code = (y) => [commit(asked, y), line(asked, y, codeStarts, y, 'ghost'), line(codeStarts, y, codeEnds, y, 'work')];

export default {
  file: 'compare/ai-coding-approaches.svg',
  title: 'Vibe coding, spec-driven development and agentic engineering: what a person checks, and when, on the same change',
  shows: ['time', 'gate', 'feedback-delay'],
  height: 510,
  body: () => [
    text(20, 24, 'Look at where a person first reads something, and how often after that.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One example change, the same writing in each row. A bar is a check by a person.', { cls: 'note' }),

    span(asked, codeStarts - 6, 86),
    text((asked + codeStarts) / 2, 76, 'before code exists', { cls: 'note', anchor: 'middle' }),
    span(codeStarts, codeEnds, 86),
    text((codeStarts + codeEnds) / 2, 76, 'the agent writes the code', { cls: 'note', anchor: 'middle' }),

    name(vibe, 'Vibe coding'),
    code(vibe),
    delayArc(asked, codeEnds, vibe - 8, 34),
    text(360, vibe - 50, 'first check: run the result', { cls: 'on-loop', anchor: 'middle' }),
    event(codeEnds, vibe),
    text(codeEnds, vibe + 34, 'run, accept', { cls: 'note', anchor: 'middle' }),
    text(450, vibe + 34, 'no change is read', { cls: 'note', anchor: 'middle' }),

    name(spec, 'Spec-driven', 'development'),
    code(spec),
    delayArc(asked, 188, spec - 20, 20),
    text(196, spec - 38, 'first check', { cls: 'on-loop' }),
    check(188, spec, 'spec'),
    check(238, spec, 'plan'),
    check(288, spec, 'tasks'),
    check(410, spec, 'change 1'),
    check(490, spec, 'change 2'),
    check(570, spec, 'change 3'),

    name(agentic, 'Agentic', 'engineering'),
    code(agentic),
    delayArc(asked, 288, agentic - 20, 24),
    text(214, agentic - 56, 'first check', { cls: 'on-loop', anchor: 'middle' }),
    check(288, agentic, 'plan'),
    text(450, agentic + 34, 'the agent runs and fixes', { cls: 'note', anchor: 'middle' }),
    check(570, agentic, 'diff, tests'),
    commit(610, agentic),
    line(570, agentic, 610, agentic, 'work'),
    carry([610], 690, agentic, 50),
    text(704, agentic - 60, 'update instructions', { cls: 'on-loop', anchor: 'end' }),
    text(704, agentic + 34, 'next task', { cls: 'note', anchor: 'end' }),

    timeAxis(20, 704, 482, 'one change, from request on'),
  ],
};
