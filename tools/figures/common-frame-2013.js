import { commit, handoff, line, text, timeAxis } from '../lib/draw.js';

const x = (year) => 170 + (year - 1995) * 16;
const standard = 114;
const japan = 222;

const built = (from, to) => handoff(x(from), standard + 7, x(to), japan - 8);

export default {
  file: 'processes/common-frame-2013.svg',
  title: 'Editions of ISO/IEC 12207 and of Common Frame on one time axis, with each Common Frame edition linked to the standard it is built on',
  shows: ['time'],
  height: 322,
  body: () => [
    text(20, 24, 'Common Frame editions followed the standard until 2013.', { cls: 'strong' }),
    text(20, 44, 'The 2009 second edition of the 2007 version is not shown.', { cls: 'note' }),

    text(20, standard - 2, '12207'),
    text(20, standard + 15, 'the standard', { cls: 'note' }),
    text(20, japan - 2, 'Common Frame'),
    text(20, japan + 15, 'in Japan', { cls: 'note' }),

    line(x(1995), standard, 700, standard, 'work'),
    line(x(1998), japan, x(2013), japan, 'work'),
    [1995, 2008, 2017, 2026].map((year) => [commit(x(year), standard), text(x(year), standard - 14, `${year}`, { anchor: 'middle' })]),
    [2002, 2004].map((year) => commit(x(year), standard)),
    text((x(2002) + x(2004)) / 2, standard - 14, 'amendments', { cls: 'note', anchor: 'middle' }),
    [1998, 2007, 2013].map((year) => [commit(x(year), japan), text(x(year), japan + 26, `${year}`, { anchor: 'middle' })]),

    built(1995, 1998),
    built(2004, 2007),
    built(2008, 2013),

    text(x(2017) - 8, japan - 4, 'no edition for'),
    text(x(2017) - 8, japan + 13, '2017 or later'),

    timeAxis(20, 704, 298),
  ],
};
