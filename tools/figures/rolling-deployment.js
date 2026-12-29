import { polygon, text, timeAxis } from '../lib/draw.js';

const columns = [170, 270, 370, 470, 570];
const rows = [96, 134, 172, 210, 248];
const size = 28;

const box = (x, y, cls) => polygon([[x, y], [x + size, y], [x + size, y + size], [x, y + size]], cls);

export default {
  file: 'processes/rolling-deployment.svg',
  title: 'Rolling deployment: instances are replaced one at a time while old and new versions both serve',
  shows: ['time'],
  height: 372,
  body: () => [
    text(20, 24, 'Old and new versions serve side by side until the last instance changes.', { cls: 'strong' }),
    text(20, 44, 'Schematic. Four instances, one extra allowed during the update.', { cls: 'note' }),
    text(20, 82, 'instances', { cls: 'note' }),
    columns.map((x, step) => rows.map((y, i) => {
      if (i < step) return box(x, y, 'done-fill');
      if (i < 4) return box(x, y, 'commit');
      return step > 0 && step < 4 ? box(x, y, 'ghost') : [];
    })),
    box(20, 120, 'commit'),
    text(56, 139, 'old', { cls: 'note' }),
    box(20, 160, 'done-fill'),
    text(56, 179, 'new', { cls: 'note' }),
    box(20, 248, 'ghost'),
    text(56, 267, 'starting', { cls: 'note' }),
    text(columns[0] + size / 2, 302, 'start', { cls: 'note', anchor: 'middle' }),
    text((columns[1] + columns[3] + size) / 2, 302, 'both versions in service', { cls: 'on-wait', anchor: 'middle' }),
    text(columns[4] + size / 2, 302, 'done', { cls: 'note', anchor: 'middle' }),
    timeAxis(150, 690, 340),
  ],
};
