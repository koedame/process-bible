import { line, handoff, event, text, timeAxis } from '../lib/draw.js';

const label = (x, y, content, cls = '') => text(x, y, content, { cls, anchor: 'middle' });
const lane = (y, name) => [text(20, y + 4, name), line(150, y, 696, y, 'ghost')];

export default {
  file: 'processes/chatops.svg',
  title: 'A command typed in a shared chat room, run by a bot on operational systems, with the command and its result visible to the whole team',
  shows: ['time', 'handoff'],
  height: 400,
  body: () => [
    text(20, 24, 'The command and its result land where teammates can see them.', { cls: 'strong' }),
    text(20, 42, 'Schematic, not to scale. Positions show order, not measured durations.', { cls: 'note' }),

    lane(100, 'Teammates'),
    lane(188, 'Chat room'),
    lane(276, 'Bot'),
    lane(330, 'Systems'),

    line(150, 188, 660, 188, 'work'),

    handoff(196, 106, 208, 180),
    event(208, 188),
    label(262, 90, 'one types a command', 'note'),

    handoff(214, 196, 262, 270),
    event(266, 276),
    line(266, 276, 420, 276, 'work'),
    handoff(284, 282, 302, 322),
    handoff(380, 324, 400, 284),
    label(340, 353, 'runs the codified task', 'note'),

    handoff(420, 270, 470, 196),
    event(474, 188),
    label(530, 210, 'result posted', 'note'),

    handoff(478, 180, 488, 108),
    handoff(490, 180, 560, 108),
    label(490, 90, 'others see both and join in', 'note'),

    timeAxis(150, 696, 372, 'time'),
  ],
};
