import assert from 'node:assert/strict';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { after, test } from 'node:test';
import { loadCatalog } from '../../src/lib/catalog.js';
import { chooseIndex } from '../../src/lib/choose-index.js';
import { pageMarkdown } from '../../src/lib/markdown-pages.js';
import { mcpCatalog, mcpSearch } from '../../src/lib/mcp-data.js';
import { assetsFrom, environment, textOf, tool } from './mcp-env.js';

const repo = mkdtempSync(join(tmpdir(), 'pb-kit-'));
after(() => rmSync(repo, { recursive: true, force: true }));
cpSync(resolve('../bundle'), join(repo, 'bundle'), { recursive: true });
mkdirSync(join(repo, 'tools'));
cpSync(resolve('../tools/catalog.json'), join(repo, 'tools/catalog.json'));

const scrum = join(repo, 'bundle/en/processes/scrum.md');
writeFileSync(scrum, readFileSync(scrum, 'utf8').replace(/^x-pb-kit: .*$/m, 'x-pb-kit: scrum-kit'));
const daily = join(repo, 'bundle/en/processes/daily-scrum.md');
writeFileSync(daily, readFileSync(daily, 'utf8').replace(/^x-pb-kit: .*$/m, 'x-pb-kit: { see: scrum }'));
mkdirSync(join(repo, 'bundle/en/start/scrum-kit'), { recursive: true });
writeFileSync(
  join(repo, 'bundle/en/start/scrum-kit.md'),
  '---\ntype: Starter Kit\ntitle: Start Scrum\ndescription: Steps and a board.\nx-pb-id: scrum-kit\nx-pb-process: scrum\nx-pb-reviewed: 2026-12-27\n---\nOpen [the board](scrum-kit/board.md).\n\n## First day\n\nName one Product Owner.\n\nHold the [Daily Scrum](../processes/daily-scrum.md).\n',
);
writeFileSync(join(repo, 'bundle/en/start/scrum-kit/board.md'), '# Board\n\n| To do | Doing | Done |\n|---|---|---|\n');

const data = loadCatalog(repo);
const files = {
  '/mcp-data/catalog.json': JSON.stringify(mcpCatalog(data)),
  '/mcp-data/search.json': JSON.stringify(mcpSearch(data)),
  '/choose-index.json': JSON.stringify(chooseIndex(data)),
  '/start/scrum-kit.md': pageMarkdown(data.find('start', 'scrum-kit'), data),
  '/start/scrum-kit/board.md': data.templateText.get('start/scrum-kit/board.md'),
};
const env = environment(assetsFrom((path) => files[path] ?? null));

test('when a process has a starter kit, get_starter_kit returns the kit page and every template file, by process or by kit id', async () => {
  for (const id of ['scrum', 'scrum-kit']) {
    const result = await tool(env, 'get_starter_kit', { id });
    assert.equal(result.isError, undefined, textOf(result));
    const written = textOf(result);
    assert.match(written, /Starter kit for Scrum: https:\/\/process-bible\.koeda\.me\/start\/scrum-kit\//);
    assert.match(written, /## First day\n\nName one Product Owner\./);
    assert.match(written, /File "board\.md" \(https:\/\/process-bible\.koeda\.me\/start\/scrum-kit\/board\.md\):\n\n# Board/);
    assert.match(written, /\]\(https:\/\/process-bible\.koeda\.me\/start\/scrum-kit\/board\.md\)/);
    assert.match(written, /content version 2026-12-27\./);
  }
});

test('when a process is started as part of another, get_starter_kit says so and returns the kit of the other', async () => {
  const written = textOf(await tool(env, 'get_starter_kit', { id: 'daily-scrum' }));
  assert.match(written, /^Daily Scrum is started as part of Scrum; what follows is the starter kit of Scrum\.\nStarter kit for Daily Scrum: https:\/\/process-bible\.koeda\.me\/start\/scrum-kit\//);
  assert.match(written, /## First day/);
  assert.match(written, /File "board\.md"/);
});

test('when a starter kit is in the bundle, search finds it as a starter kit', async () => {
  const { structuredContent } = await tool(env, 'search', { query: 'Start Scrum', type: 'starter-kit' });
  assert.equal(structuredContent.results[0]?.id, 'scrum-kit');
  assert.deepEqual(structuredContent.results.filter((r) => r.type !== 'starter-kit'), []);
});

test('when a process says there is nothing to start, get_starter_kit gives that reason', async () => {
  const none = data.sections.processes.find((p) => p.data['x-pb-kit']?.none);
  if (!none) return;
  const result = await tool(env, 'get_starter_kit', { id: none.id });
  assert.ok(textOf(result).includes(`There is no starter kit for ${none.title}: ${none.data['x-pb-kit'].none}`));
});
