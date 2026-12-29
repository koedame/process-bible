import { asList } from '../catalog.js';

export function cited(data, id, quote) {
  const page = data.find('processes', id);
  if (!page) throw new Error(`The map draws "${id}", which has no page in bundle/en/processes.`);
  const lines = page.text.split('\n');
  const found = lines.filter((value) => value.includes(quote));
  if (!found.length) throw new Error(`bundle/en/processes/${id}.md no longer says "${quote}". Change the entry in site/src/lib/map/ to match the page.`);
  const keys = new Set(found.flatMap((value) => [...value.matchAll(/\[\^([^\]\s]+)\]/g)].map((match) => match[1])));
  for (const match of found.join('\n').matchAll(/\bsource: ([a-z0-9-]+)/g)) keys.add(match[1]);
  return { page, sources: asList(page.data['x-pb-sources']).filter((source) => keys.has(source.key)) };
}
