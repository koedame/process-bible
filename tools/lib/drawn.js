import { readdirSync } from 'node:fs';
import { figure } from './draw.js';

const sources = new URL('../figures/', import.meta.url);

export async function drawnFigures() {
  const files = new Map();
  for (const name of readdirSync(sources).filter((n) => n.endsWith('.js')).sort()) {
    const { default: spec } = await import(new URL(name, sources));
    files.set(spec.file, figure({ ...spec, body: spec.body() }));
  }
  return files;
}
