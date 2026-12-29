import { commit, delayArc, event, line, span, text, timeAxis } from '../lib/draw.js';

const at = (participant) => 56 + (participant - 1) * 39;
const after = (participant) => at(participant) + 19.5;
const participants = Array.from({ length: 16 }, (_, i) => i + 1);
const changes = [1, 2, 5, 8, 9, 10];
const [rite, batch] = [172, 392];

const sessions = (y) => participants.map((p) => [event(at(p), y), text(at(p), y + 24, String(p), { cls: 'note', anchor: 'middle' })]);

export default {
  file: 'processes/rite-method.svg',
  title: 'RITE in the Age of Empires II tutorial test: six revisions made between participants, each tried on the people who came next',
  shows: ['time', 'feedback-delay'],
  height: 480,
  body: () => [
    text(20, 24, 'Look for how soon a change meets a new person: at the next session.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Upper row: the Age of Empires II tutorial test reported in 2002. Both rows use the same scale.', { cls: 'note' }),

    text(20, 76, 'RITE: the tutorial changes while the test runs', { cls: 'on-work' }),
    text(700, 76, 'large dot: participant · blue dot: new version', { cls: 'note', anchor: 'end' }),
    line(36, rite, 690, rite, 'work'),
    sessions(rite),
    changes.map((p) => [commit(after(p), rite), delayArc(after(p), at(p + 1), rite - 7, 26)]),

    text(after(1) - 6, 116, 'trees, exploring taught', { cls: 'on-loop' }),
    span(at(2), at(16), rite + 42),
    text((at(2) + at(16)) / 2, rite + 62, 'the missing-trees problem did not show up again in 15 participants', { cls: 'note', anchor: 'middle' }),

    text(after(8) + 10, 100, 'new wording', { cls: 'on-loop', anchor: 'end' }),
    text(after(8) + 10, 117, 'fails with 9', { cls: 'on-loop', anchor: 'end' }),
    text(after(9) - 11, 108, 'changed again', { cls: 'on-loop' }),
    span(at(10), at(16), rite + 80),
    text((at(10) + at(16)) / 2, rite + 100, 'the wording problem was not seen in these 7', { cls: 'note', anchor: 'middle' }),

    text(20, 326, 'For contrast, a conventional test: every participant gets the same version', { cls: 'on-work' }),
    line(36, batch, after(16), batch, 'work'),
    sessions(batch),
    commit(after(16), batch),
    line(after(16), batch, 690, batch, 'ghost'),
    span(at(1), after(16), batch - 26),
    text((at(1) + after(16)) / 2, batch - 36, 'what participant 1 ran into stays in the design until the last session', { cls: 'note', anchor: 'middle' }),
    text(700, batch + 48, 'changes come after; no one here tries them', { cls: 'note', anchor: 'end' }),

    timeAxis(20, 704, 456),
  ],
};
