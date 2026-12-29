import { commit, event, handoff, line, release, text, timeAxis } from '../lib/draw.js';

const [start, first, second, end] = [130, 330, 570, 700];
const own = 100;
const pw = 190;
const rv = 270;
const ps = 340;
const po = 400;
const found = 390;
const fixed = 450;

const lane = (y, code, name) => [text(20, y, code, { cls: 'strong' }), text(20, y + 18, name, { cls: 'note' })];

export default {
  file: 'processes/secure-software-development-framework.svg',
  title: 'SSDF: its four groups of practices added to a release cycle, with what a vulnerability teaches going into the next release',
  shows: ['time', 'relation', 'handoff'],
  height: 474,
  body: () => [
    text(20, 24, 'What one release teaches goes into how the next is made.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The framework groups practices by purpose and does not order them.', { cls: 'note' }),

    text(20, own + 5, 'your cycle'),
    line(start, own, end, own, 'work'),
    [first, second].map((x, i) => [release(x, own), text(x + 20, own - 14, `release ${i + 1}`, { cls: 'note' })]),

    lane(pw, 'PW', 'produce'),
    line(start, pw, first, pw, 'work'),
    line(first + 8, pw, second, pw, 'work'),
    [start, first + 8, second].map((x) => commit(x, pw)),
    text(230, pw - 12, 'build release 1 securely', { cls: 'note', anchor: 'middle' }),
    text(500, pw - 12, 'build release 2', { cls: 'note', anchor: 'middle' }),

    lane(rv, 'RV', 'respond'),
    line(found, rv, fixed, rv, 'urgent'),
    event(found, rv),
    text(found - 10, rv + 5, 'flaw in release 1', { cls: 'on-urgent', anchor: 'end' }),
    text(fixed + 8, rv + 5, 'fix, find root cause'),
    handoff(fixed, rv - 4, 530, pw + 6),

    lane(ps, 'PS', 'protect'),
    line(start, ps, end, ps, 'done'),
    [first, second].map((x) => event(x, ps)),
    text(start, ps - 12, 'guard code from tampering, archive each release', { cls: 'note' }),

    lane(po, 'PO', 'prepare'),
    line(start, po, end, po, 'done'),
    text(start, po - 12, 'requirements, roles, tools, secure environments', { cls: 'note' }),

    timeAxis(130, 704, 446),
  ],
};
