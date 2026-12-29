import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { extname, join, resolve } from 'node:path';
import { parsePage } from '../../../tools/lib/load.js';
import { hasSkill, SKILL_NAME, skillFiles } from '../../../tools/lib/skill.js';
import { zip } from './zip.js';

const MIME_TYPES = {
  '.md': 'text/markdown',
  '.csv': 'text/csv',
  '.json': 'application/json',
  '.yml': 'application/yaml',
  '.yaml': 'application/yaml',
  '.py': 'text/x-python',
  '.sh': 'text/x-shellscript',
};
const PLAIN_PATH = /^[A-Za-z0-9._/-]+$/;

export function skillSource(repoDir = resolve('..')) {
  const dir = join(repoDir, 'skills', SKILL_NAME);
  if (!hasSkill(dir)) throw new Error(`${dir} has no SKILL.md`);
  const listed = JSON.parse(readFileSync(join(repoDir, 'tools', 'catalog.json'), 'utf8'));
  return skillFiles(repoDir, listed);
}

export function skillZip(repoDir) {
  return zip([...skillSource(repoDir)].map(([rel, data]) => ({ name: `${SKILL_NAME}/${rel}`, data })));
}

export function skillIndex(files = skillSource()) {
  const utf8 = new TextDecoder('utf-8', { fatal: true });
  return {
    formatVersion: 1,
    name: SKILL_NAME,
    frontmatter: parsePage(files.get('SKILL.md').toString('utf8')).data,
    files: [...files].map(([path, data]) => {
      if (!PLAIN_PATH.test(path)) throw new Error(`${path} cannot be written in a URI as it is`);
      utf8.decode(data);
      return { path, digest: `sha256:${createHash('sha256').update(data).digest('hex')}`, size: data.length, mimeType: MIME_TYPES[extname(path)] ?? 'text/plain' };
    }),
  };
}
