import { carry, event, handoff, heldItems, line, reject, text, timeAxis } from '../lib/draw.js';

const top = 160;
const bottom = 310;
const incident = 90;
const discussion = 240;
const actions = 390;
const again = 590;

export default {
  file: 'processes/blameless-postmortem.svg',
  title: 'Blameless postmortem: under blame what people saw stays with them, and without blame it reaches actions that change the system',
  shows: ['time', 'handoff'],
  height: 480,
  body: () => [
    text(20, 24, 'Without blame, what people saw can reach the fix.', { cls: 'strong' }),
    text(20, 44, 'Schematic. The second incident and the spacing of the steps are invented.', { cls: 'note' }),

    text(20, 84, 'Where people are blamed', { cls: 'strong' }),
    line(incident, top, 690, top, 'work'),
    reject(incident, top, 7),
    heldItems(incident + 50, top - 32, 4),
    text(incident + 100, top - 30, 'what people saw stays with them', { cls: 'on-wait' }),
    reject(again, top, 7),
    text(incident, top + 26, 'incident', { anchor: 'middle' }),
    text(again, top + 26, 'the same failure again', { anchor: 'middle' }),

    text(20, 224, 'Blameless postmortem', { cls: 'strong' }),
    line(incident, bottom, 690, bottom, 'work'),
    reject(incident, bottom, 7),
    [-130, -65, 0].map((dx) => handoff(discussion + dx, bottom + 70, discussion + dx / 16, bottom + 10)),
    text(incident, bottom + 90, 'what each person did and saw, and why it made sense then'),
    event(discussion, bottom),
    event(actions, bottom),
    event(again, bottom),
    text(discussion, bottom - 14, 'discussion', { anchor: 'middle' }),
    text(actions - 10, bottom - 14, 'actions', { anchor: 'end' }),
    carry([actions], again, bottom, 62),
    text((actions + again) / 2, bottom - 74, 'changes to systems and processes', { cls: 'on-loop', anchor: 'middle' }),
    text(incident, bottom + 26, 'incident', { anchor: 'middle' }),
    text(again, bottom + 26, 'same conditions,', { anchor: 'middle' }),
    text(again, bottom + 43, 'changed system', { anchor: 'middle' }),

    timeAxis(20, 704, 448),
  ],
};
