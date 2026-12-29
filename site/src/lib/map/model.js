import { asList } from '../catalog.js';
import { LAYERS, SYMMETRIC_RELATIONS } from '../../../../tools/lib/schema.js';

export const byYear = (a, b) => a.year - b.year || a.title.localeCompare(b.title, 'en');

export function mapModel(data) {
  const processes = data.sections.processes
    .map((page) => ({ id: page.id, title: page.title, layer: page.data['x-pb-layer'], year: Number(page.data['x-pb-origin'].year) }))
    .sort(byYear);
  const byId = new Map(processes.map((p) => [p.id, p]));
  const relations = [];
  const seen = new Set();
  for (const page of data.sections.processes) {
    for (const { to, type } of asList(page.data['x-pb-relations'])) {
      if (!byId.has(to)) continue;
      const ends = SYMMETRIC_RELATIONS.includes(type) ? [page.id, to].sort() : [page.id, to];
      const key = `${type} ${ends.join(' ')}`;
      if (seen.has(key)) continue;
      seen.add(key);
      relations.push({ from: page.id, to, type });
    }
  }
  const layers = Object.entries(LAYERS).map(([key, title], index) => ({ key, title, number: index + 1, processes: processes.filter((p) => p.layer === key) }));
  return { processes, byId, relations, layers };
}
