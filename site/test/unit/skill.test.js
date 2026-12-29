import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { test } from 'node:test';
import { skillZip } from '../../src/lib/skill.js';
import { entries } from './zip-entries.js';

const skills = resolve('..', 'skills');
const archive = readFileSync(resolve('dist', 'skill', 'process-bible.zip'));

const written = ['SKILL.md', 'LICENSE', 'NOTICE.md'];
const lists = ['processes.md', 'problems.md', 'situations.md'];
const processIds = readdirSync(resolve('..', 'bundle', 'en', 'processes'))
  .filter((name) => name.endsWith('.md') && name !== 'index.md')
  .map((name) => name.slice(0, -3));

test('when the site is built, the skill zip holds the hand-written files unchanged, the lists and a card for every process', () => {
  const found = entries(archive);
  for (const file of written) assert.ok(found.get(`process-bible/${file}`).equals(readFileSync(join(skills, 'process-bible', file))), file);
  for (const file of lists) assert.ok(found.has(`process-bible/references/catalog/${file}`), file);
  assert.ok(processIds.length > 0);
  for (const id of processIds) assert.ok(found.has(`process-bible/references/catalog/processes/${id}.md`), id);
  assert.deepEqual([...found.keys()].filter((name) => !name.startsWith('process-bible/')), []);
});

test('when a page of the bundle changes, the card in the zip changes with it', () => {
  const repo = mkdtempSync(join(tmpdir(), 'pb-zip-'));
  try {
    for (const part of ['bundle', 'skills', join('tools', 'catalog.json')]) cpSync(resolve('..', part), join(repo, part), { recursive: true });
    const [id] = processIds;
    const page = join(repo, 'bundle', 'en', 'processes', `${id}.md`);
    const card = `process-bible/references/catalog/processes/${id}.md`;
    const before = entries(skillZip(repo)).get(card).toString('utf8');
    writeFileSync(page, readFileSync(page, 'utf8').replace(/^description: .*$/m, 'description: A sentence this test wrote.'));
    const after = entries(skillZip(repo)).get(card).toString('utf8');
    assert.doesNotMatch(before, /A sentence this test wrote/);
    assert.match(after, /A sentence this test wrote/);
  } finally {
    rmSync(repo, { recursive: true, force: true });
  }
});
