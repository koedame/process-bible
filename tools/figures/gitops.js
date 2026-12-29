import { commit, event, handoff, line, reject, text, timeAxis } from '../lib/draw.js';

const store = 112;
const system = 252;

export default {
  file: 'processes/gitops.svg',
  title: 'GitOps: software agents pull the declared state and keep the running system matching it',
  shows: ['time', 'handoff'],
  height: 342,
  body: () => [
    text(20, 24, 'An agent keeps pulling the declared state and applying it to the running system.', { cls: 'strong' }),
    text(20, 44, 'Schematic. One change to the declared state, then one edit made by hand.', { cls: 'note' }),

    text(20, store - 6, 'Desired state'),
    text(20, store + 12, 'versioned store', { cls: 'note' }),
    text(20, system - 6, 'Running'),
    text(20, system + 12, 'system', { cls: 'note' }),

    line(150, store, 700, store, 'work'),
    commit(170, store),
    text(170, store - 14, 'version 1', { cls: 'note', anchor: 'middle' }),
    commit(300, store),
    text(300, store - 14, 'version 2', { cls: 'note', anchor: 'middle' }),

    line(150, system, 340, system, 'done'),
    line(340, system, 480, system, 'done'),
    line(480, system, 580, system, 'urgent'),
    line(580, system, 700, system, 'done'),

    handoff(184, store + 8, 204, system - 8),
    handoff(310, store + 8, 340, system - 8),
    text(352, 176, 'agent pulls version 2', { cls: 'note' }),
    text(352, 194, 'and applies it', { cls: 'note' }),

    reject(480, system, 6),
    text(480, system + 26, 'edit by hand: drift', { cls: 'on-urgent', anchor: 'middle' }),
    event(580, system),
    handoff(560, store + 8, 580, system - 8),
    text(590, 176, 'applied again', { cls: 'note' }),
    text(590, 194, 'no new commit', { cls: 'note' }),

    timeAxis(150, 704, 312),
  ],
};
