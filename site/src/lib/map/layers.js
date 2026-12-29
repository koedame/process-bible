import { event, line, merge, text, timebox } from '../../../../tools/lib/draw.js';
import { heading, wrap } from './layout.js';

export const CROSSING_TYPES = ['part-of', 'derived-from', 'reaction-to', 'implements', 'used-with'];

const column = (number) => 316 + (number - 1) * 45;

export function layerTies(model) {
  const number = new Map(model.layers.map((l) => [l.key, l.number]));
  const reach = new Map();
  const add = (from, to) => {
    const [own, other] = [from, to].map((id) => number.get(model.byId.get(id).layer));
    if (own === other) return;
    if (!reach.has(from)) reach.set(from, new Set());
    reach.get(from).add(other);
  };
  for (const relation of model.relations.filter((r) => CROSSING_TYPES.includes(r.type))) {
    add(relation.from, relation.to);
    add(relation.to, relation.from);
  }
  return model.layers.map((layer) => ({
    ...layer,
    crossing: layer.processes
      .filter((p) => reach.has(p.id))
      .map((p) => ({ process: p, others: [...reach.get(p.id)].sort((a, b) => a - b) }))
      .sort((a, b) => b.others.length - a.others.length || a.others[0] - b.others[0] || a.process.title.localeCompare(b.process.title, 'en')),
    inside: layer.processes.filter((p) => !reach.has(p.id)).sort((a, b) => a.title.localeCompare(b.title, 'en')),
  }));
}

function listing(names, chars) {
  const lines = [''];
  for (const [index, name] of names.entries()) {
    const piece = index < names.length - 1 ? `${name},` : name;
    const last = lines.at(-1);
    if (last && `${last} ${piece}`.length > chars) lines.push(piece);
    else lines[lines.length - 1] = last ? `${last} ${piece}` : piece;
  }
  return lines;
}

export function layersFigure(model) {
  const top = heading('Nine layers of the work, and which processes are tied to more than one', [
    'Filled dot: the layer a process works on. Ring: another layer where it is used with,',
    'is part of, or descends from something. Alternatives and mix-ups are not counted.',
  ]);
  const body = [...top.body];
  let y = top.bottom + 22;
  for (const layer of layerTies(model)) {
    const count = layer.processes.length;
    body.push(line(20, y, 700, y, 'measure'));
    body.push(text(20, y + 22, `${layer.number}  ${layer.title}`, { cls: 'strong' }));
    const reached = count ? `${count} pages, ${layer.crossing.length} tied to another layer` : 'no pages yet';
    body.push(text(34, y + 40, reached, { cls: 'note' }));
    y += 50;
    if (layer.crossing.length) {
      body.push(model.layers.map((l) => text(column(l.number), y - 28, String(l.number), { cls: l.number === layer.number ? 'strong' : 'note', anchor: 'middle' })));
      body.push(timebox(column(layer.number) - 16, column(layer.number) + 16, y - 2, layer.crossing.reduce((sum, c) => sum + 23 + (wrap(c.process.title, 33).length - 1) * 17, 0)));
    }
    for (const { process, others } of layer.crossing) {
      const lines = wrap(process.title, 33);
      const mid = y + 11;
      const all = [layer.number, ...others].map(column);
      body.push(lines.map((value, i) => text(34, mid + 5 + i * 17, value)));
      body.push(line(Math.min(...all), mid, Math.max(...all), mid, 'axis'));
      body.push(others.map((other) => merge(column(other), mid)), event(column(layer.number), mid));
      y += 23 + (lines.length - 1) * 17;
    }
    if (layer.inside.length) {
      y += 6;
      const lead = 'Tied to no other layer: ';
      const lines = listing(layer.inside.map((p) => p.title), 90);
      lines[0] = `${lead}${lines[0]}`;
      const fitted = lines[0].length > 92 ? [lead.trim(), ...listing(layer.inside.map((p) => p.title), 90)] : lines;
      body.push(fitted.map((value, i) => text(34, y + 14 + i * 18, value, { cls: 'note' })));
      y += fitted.length * 18 + 4;
    }
    y += 10;
  }
  return { title: 'The nine layers and the processes in each, with their ties to other layers', shows: ['relation'], height: y + 8, body };
}
