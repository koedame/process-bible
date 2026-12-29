import { commit, handoff, line, text, timeAxis } from '../lib/draw.js';

const x = (year) => 160 + (year - 1995) * 16.5;
const systems = 112;
const software = 222;

const editions = (years, y, above) =>
  years.map((year) => [commit(x(year), y), text(x(year), above ? y - 14 : y + 26, `${year}`, { anchor: 'middle' })]);

export default {
  file: 'processes/iso-iec-ieee-12207-software-life-cycle-processes.svg',
  title: 'Editions of ISO/IEC/IEEE 15288 and 12207 on one time axis, linked at 2008 and from 15288 of 2015 to 12207 of 2017',
  shows: ['time'],
  height: 316,
  body: () => [
    text(20, 24, 'The software standard and the system standard were brought into line.', { cls: 'strong' }),
    text(20, 44, 'Editions only. The 2002 and 2004 amendments to 12207 are not shown.', { cls: 'note' }),

    text(20, systems - 2, '15288'),
    text(20, systems + 15, 'for systems', { cls: 'note' }),
    text(20, software - 2, '12207'),
    text(20, software + 15, 'for software', { cls: 'note' }),

    line(x(2002), systems, 700, systems, 'work'),
    line(x(1995), software, 700, software, 'work'),
    editions([2002, 2008, 2015, 2023], systems, true),
    editions([1995, 2008, 2017, 2026], software, false),

    line(x(2008), systems + 7, x(2008), software - 7, 'measure'),
    text(x(2008) - 10, 163, 'harmonized for', { anchor: 'end' }),
    text(x(2008) - 10, 180, 'concurrent use', { anchor: 'end' }),

    handoff(x(2015), systems + 6, x(2017) - 3, software - 8),
    text(x(2017) + 8, 155, '12207:2017 has the'),
    text(x(2017) + 8, 172, 'same process structure'),
    text(x(2017) + 8, 189, 'as 15288:2015'),

    timeAxis(20, 704, 292),
  ],
};
