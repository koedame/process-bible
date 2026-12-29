import { branchLine, commit, event, gate, line, release, returnArc, text, timeAxis } from '../lib/draw.js';

const [top, faqY, seenY, manualY, buildY] = [130, 170, 230, 280, 330];
const [prototype, pressRelease, faq, review, experience, manual, build, launch] = [50, 170, 250, 324, 424, 504, 584, 680];

export default {
  file: 'processes/working-backwards.svg',
  title: 'Working Backwards: in the 2006 account the launch press release comes first, and the documents then move closer to the build',
  shows: ['time', 'gate', 'abstraction-level'],
  height: 420,
  body: () => [
    text(20, 24, 'The 2006 account starts at the press release and steps down to the build.', { cls: 'strong' }),
    text(20, 42, 'Schematic. Lower is closer to implementation. Widths are not durations.', { cls: 'note' }),

    line(pressRelease, top - 8, pressRelease, 80, 'ghost'),
    line(pressRelease, 80, launch, 80, 'ghost'),
    line(launch, 80, launch, buildY - 50, 'ghost'),
    text(420, 72, 'the press release speaks as if from launch day', { cls: 'note', anchor: 'middle' }),

    event(prototype, top),
    line(prototype + 10, top, pressRelease - 10, top, 'ghost'),
    text(20, 158, '2026: prototype first', { cls: 'note' }),
    text(20, 175, 'if problem is clear,', { cls: 'note' }),
    text(20, 192, 'approach uncertain', { cls: 'note' }),

    branchLine(pressRelease, top, faq, faqY),
    line(faq, faqY, review, faqY, 'work'),
    branchLine(review, faqY, experience, seenY),
    branchLine(experience, seenY, manual, manualY),
    branchLine(manual, manualY, build, buildY),
    line(build, buildY, launch, buildY, 'work'),

    commit(pressRelease, top),
    commit(faq, faqY),
    commit(experience, seenY),
    commit(manual, manualY),
    commit(build, buildY),
    release(launch, buildY, 44),

    text(pressRelease - 10, 122, 'press release', { anchor: 'end' }),
    text(faq, 196, 'FAQ', { anchor: 'middle' }),
    gate(review, faqY - 20, 40),
    text(review + 10, 156, 'review (2022 account; placed by us)'),
    returnArc(review - 4, pressRelease + 4, faqY - 14, 26, { endY: top - 8 }),
    text(review + 10, 130, 'blocking concerns: rework PR/FAQ', { cls: 'on-loop' }),

    text(experience - 4, 252, 'customer experience', { anchor: 'end' }),
    text(manual - 8, 302, 'user manual', { anchor: 'end' }),
    text(build, 356, 'build', { anchor: 'middle' }),
    text(launch, 356, 'launch', { cls: 'on-done', anchor: 'middle' }),

    timeAxis(20, 704, 392),
  ],
};
