import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { loadCatalog } from '../../src/lib/catalog.js';
import { chooseIndex } from '../../src/lib/choose-index.js';
import { recommend } from '../../src/lib/recommend.js';
import { absolute } from '../../src/lib/urls.js';
import { AXES } from '../../../tools/lib/schema.js';
import { SECURITY_HEADERS } from '../../worker/headers.js';
import worker, { checkOrigin } from '../../worker/index.js';
import { TOOLS } from '../../worker/tools.js';
import { assetsFrom, config, distFile, environment, LEGACY, local, MODERN, ORIGIN, request, rpc, textOf, tool } from './mcp-env.js';

assert.ok(existsSync(resolve('dist/mcp-data/catalog.json')), 'Run `npm run build` first.');

const NAMES = ['compare', 'get_problem', 'get_process', 'get_relations', 'get_starter_kit', 'list_processes', 'recommend', 'search'];
const assets = assetsFrom(distFile);
const env = environment(assets);
const data = loadCatalog();
const screenIndex = JSON.parse(distFile('/choose-index.json'));
const built = JSON.parse(distFile('/mcp-data/catalog.json'));

const assertAbout = (result) => {
  const last = result.content.at(-1).text;
  assert.match(last, /Process Bible \(https:\/\/process-bible\.koeda\.me\), content version \d{4}-\d{2}-\d{2}\.[0-9a-f]{8}/);
  assert.match(last, /CC BY 4\.0 \(https:\/\/creativecommons\.org\/licenses\/by\/4\.0\/\)/);
  if (result.structuredContent) assert.equal(result.structuredContent.about.version, built.version);
};

test('when the endpoint is asked for its tools, it names exactly the eight, all read-only, with an output schema and refusing unknown arguments', async () => {
  const { body } = await rpc(env, 'tools/list');
  assert.deepEqual(body.result.tools.map((t) => t.name).sort(), NAMES);
  for (const listed of body.result.tools) {
    assert.equal(listed.annotations.readOnlyHint, true, listed.name);
    assert.equal(listed.inputSchema.additionalProperties, false, listed.name);
    assert.equal(listed.outputSchema?.type, 'object', listed.name);
    assert.equal(listed.run, undefined);
  }
});

test('when the endpoint is asked for its tools, the list stays within 2,500 tokens at four characters a token', async () => {
  const { body } = await rpc(env, 'tools/list');
  const length = JSON.stringify({ tools: body.result.tools }).length;
  assert.ok(length <= 10000, `${length} characters`);
});

test('when get_process, get_problem or get_starter_kit answer with text, structuredContent carries the same text', async () => {
  const adopted = data.sections.processes.find((p) => p.data['x-pb-kit']?.none).id;
  for (const [name, args] of [
    ['get_process', { id: 'scrum' }],
    ['get_problem', { id: 'late-integration' }],
    ['get_starter_kit', { id: 'scrum' }],
    ['get_starter_kit', { id: 'daily-scrum' }],
    ['get_starter_kit', { id: adopted }],
  ]) {
    const { content, structuredContent: answer } = await tool(env, name, args);
    const written = content.slice(0, -1).map((part) => part.text).join('\n\n');
    const carried = name === 'get_starter_kit'
      ? [answer.markdown, ...answer.files.map((file) => `File "${file.name}" (${file.url}):\n\n${file.text}`)].join('\n\n')
      : `Page: ${answer.url}\n\n${answer.markdown}`;
    assert.equal(carried, written, `${name} ${args.id}`);
    assert.equal(answer.about.version, built.version);
    if (name === 'get_starter_kit') assert.equal(answer.available, args.id !== adopted);
  }
});

test('when a client of the handshake era initializes, it gets the server name', async () => {
  const { body } = await rpc(env, 'initialize', { protocolVersion: LEGACY, capabilities: {}, clientInfo: { name: 't', version: '1' } });
  assert.equal(body.result.protocolVersion, LEGACY);
  assert.equal(body.result.serverInfo.name, 'process-bible');
});

test('when a client of the stateless era discovers the server, it gets the version it speaks and a cacheable answer', async () => {
  const params = { _meta: { 'io.modelcontextprotocol/protocolVersion': MODERN, 'io.modelcontextprotocol/clientCapabilities': {} } };
  const { body } = await rpc(env, 'server/discover', params, { 'MCP-Protocol-Version': MODERN, 'Mcp-Method': 'server/discover' });
  assert.deepEqual(body.result.supportedVersions, [MODERN]);
  assert.equal(body.result.cacheScope, 'public');
});

for (const [axis, values] of Object.entries(AXES)) {
  for (const value of values) {
    test(`when recommend is asked about ${axis}=${value}, it answers what the chooser page answers`, async () => {
      const query = { answers: { [axis]: value } };
      const expected = recommend(screenIndex, query);
      const { structuredContent } = await tool(env, 'recommend', { ...query, limit: 20 });
      const strip = (list) => list.map(({ url, ...candidate }) => candidate);
      assert.equal(structuredContent.candidateCount, expected.candidates.length);
      assert.equal(structuredContent.nearCount, expected.near.length);
      assert.deepEqual(strip(structuredContent.candidates), expected.candidates.slice(0, 20));
      assert.deepEqual(strip(structuredContent.near), expected.near.slice(0, 20));
      assert.deepEqual(structuredContent.unmatched, expected.unmatched);
    });
  }
}

test('when recommend is asked about each problem, alone and with a situation, it answers what the chooser page answers', async () => {
  for (const { id } of screenIndex.problems) {
    for (const answers of [{}, { requirements: 'evolving', 'team-count': 'many' }]) {
      const expected = recommend(screenIndex, { answers, problems: [id] });
      const { structuredContent, isError } = await tool(env, 'recommend', { answers, problems: [id], limit: 20 });
      assert.equal(isError, undefined, id);
      assert.deepEqual(structuredContent.candidates.map((c) => c.id), expected.candidates.slice(0, 20).map((c) => c.id), id);
      assert.deepEqual(structuredContent.near.map((c) => c.id), expected.near.slice(0, 20).map((c) => c.id), id);
      assert.deepEqual(structuredContent.candidates.map((c) => c.reasons), expected.candidates.slice(0, 20).map((c) => c.reasons), id);
    }
  }
});

test('when the chooser data is read from the build, it is the data made from the bundle', () => {
  assert.deepEqual(screenIndex, JSON.parse(JSON.stringify(chooseIndex(data))));
});

test('when recommend is read page by page, the pages add up to the whole list in order', async () => {
  const query = { answers: { requirements: 'evolving' } };
  const expected = recommend(screenIndex, query).candidates.map((c) => c.id);
  const seen = [];
  for (let offset = 0; offset < expected.length; offset += 3) {
    const { structuredContent } = await tool(env, 'recommend', { ...query, limit: 3, offset });
    seen.push(...structuredContent.candidates.map((c) => c.id));
  }
  assert.deepEqual(seen, expected);
});

test('when recommend lists a process, the text carries each reason with its source and the address of the same choice on the site', async () => {
  const result = await tool(env, 'recommend', { answers: { 'release-cadence': 'continuous' }, problems: ['late-integration'] });
  const [first] = result.structuredContent.candidates;
  const written = textOf(result);
  for (const reason of first.reasons) {
    assert.ok(written.includes(reason.text), reason.text);
    if (reason.source) assert.ok(written.includes(reason.source.url), reason.source.url);
  }
  assert.equal(result.structuredContent.chooserUrl, `${ORIGIN}/choose/?release-cadence=continuous&problem=late-integration`);
  assertAbout(result);
});

test('when recommend is given nothing, it lists nothing and says what to give', async () => {
  const result = await tool(env, 'recommend', {});
  assert.equal(result.structuredContent.candidateCount, 0);
  assert.match(textOf(result), /Nothing was chosen/);
});

test('when search is given another name for a process, its page comes first with the address and a snippet', async () => {
  const result = await tool(env, 'search', { query: 'daily stand-up' });
  assert.ok(result.structuredContent.results.length > 0);
  const scrum = (await tool(env, 'search', { query: 'Scrum', type: 'process', limit: 3 })).structuredContent.results[0];
  assert.equal(scrum.id, 'scrum');
  assert.equal(scrum.url, absolute('/processes/scrum/'));
  assert.equal(scrum.markdownUrl, absolute('/processes/scrum.md'));
  assert.ok(scrum.snippet.length > 0 && !scrum.snippet.includes('[^'));
  assertAbout(result);
});

test('when search matches nothing, the answer is an empty list and not an error', async () => {
  const result = await tool(env, 'search', { query: 'zzqxv' });
  assert.equal(result.isError, undefined);
  assert.deepEqual(result.structuredContent.results, []);
});

test('when list_processes is filtered by kind, layer and AI status, it lists exactly the pages that match all of them', async () => {
  const scrum = data.find('processes', 'scrum').data;
  const filters = { kind: scrum['x-pb-kind'], layer: scrum['x-pb-layer'], ai_era: scrum['x-pb-ai-era'].status };
  const expected = data.sections.processes
    .filter((p) => p.data['x-pb-kind'] === filters.kind && p.data['x-pb-layer'] === filters.layer && p.data['x-pb-ai-era'].status === filters.ai_era)
    .map((p) => p.id);
  const result = await tool(env, 'list_processes', { ...filters, limit: 100 });
  assert.equal(result.structuredContent.total, expected.length);
  assert.deepEqual(result.structuredContent.processes.map((p) => p.id), expected.slice(0, 100));
  assertAbout(result);
});

test('when list_processes is read page by page, every process appears once', async () => {
  const seen = [];
  let total = Infinity;
  for (let offset = 0; offset < total; offset += 40) {
    const { structuredContent } = await tool(env, 'list_processes', { limit: 40, offset });
    total = structuredContent.total;
    seen.push(...structuredContent.processes.map((p) => p.id));
  }
  assert.deepEqual(seen, data.sections.processes.map((p) => p.id));
});

test('when get_process is given an id, a name or the address of a page, it returns that page as Markdown with sources and full links', async () => {
  for (const id of ['scrum', 'Scrum', `${ORIGIN}/processes/scrum/`, `${ORIGIN}/processes/scrum.md`, '/processes/scrum/']) {
    const result = await tool(env, 'get_process', { id });
    assert.equal(result.isError, undefined, id);
    const written = textOf(result);
    assert.match(written, /^Page: https:\/\/process-bible\.koeda\.me\/processes\/scrum\/\n\n---\ntype: Process\n/);
    assert.match(written, /## Sources/);
    assert.match(written, /scrumguides\.org/);
    assert.ok(!written.includes('](/'), 'a link is left without a host');
    assertAbout(result);
  }
});

test('when a name is the title of one page and another name for a second, get_process and search give the titled page first', async () => {
  const read = await tool(env, 'get_process', { id: 'Pair Programming' });
  assert.match(textOf(read), /^Page: https:\/\/process-bible\.koeda\.me\/processes\/pair-programming\/\n/);
  assert.match(textOf(await tool(env, 'get_process', { id: 'pair programming' })), /\/processes\/pair-programming\/\n/);
  assert.match(textOf(await tool(env, 'get_process', { id: 'pAIr programming' })), /\/processes\/ai-pair-programming\/\n/);
  const found = await tool(env, 'search', { query: 'Pair Programming' });
  assert.equal(found.structuredContent.results[0].id, 'pair-programming');
});

test('when get_problem is given no id, it lists every problem; given one, it returns the page with what helps', async () => {
  const all = await tool(env, 'get_problem', {});
  assert.deepEqual(all.structuredContent.problems.map((p) => p.id).sort(), data.sections.problems.map((p) => p.id).sort());
  assertAbout(all);
  const one = await tool(env, 'get_problem', { id: 'plan-cannot-change' });
  assert.match(textOf(one), /## What helps/);
  assert.match(textOf(one), /\]\(https:\/\/process-bible\.koeda\.me\/processes\/scrum\.md\)/);
  assertAbout(one);
});

test('when compare is given two to four processes, every one has the same fields, each statement with its source', async () => {
  const ids = ['scrum', 'kanban-method', 'git-flow', 'double-diamond'];
  const result = await tool(env, 'compare', { ids });
  assert.equal(result.isError, undefined, textOf(result));
  const { processes } = result.structuredContent;
  assert.deepEqual(processes.map((p) => p.id), ids);
  const keys = Object.keys(processes[0]);
  for (const entry of processes) {
    assert.deepEqual(Object.keys(entry), keys);
    assert.ok(entry.sources.length > 0 && entry.sources.every((s) => s.url.startsWith('http')));
    for (const statement of [...entry.solves, ...entry.doesNotSolve, ...entry.fit]) {
      assert.ok(statement.evidence === 'reading' || statement.source?.url, `${entry.id}: ${statement.text}`);
    }
  }
  for (const heading of ['What it solves', 'What it does not solve', 'Strengths and weaknesses', 'Sources']) {
    assert.ok(textOf(result).includes(`## ${heading}`), heading);
  }
  assertAbout(result);
});

test('when compare is given processes, it shows each page\'s whole table of where it fits and strains', async () => {
  const ids = ['shape-up', 'scrum'];
  const answer = textOf(await tool(env, 'compare', { ids }));
  for (const id of ids) {
    const table = distFile(`/processes/${id}.md`).split('## When it fits, when it strains')[1].split('\n## ')[0];
    const situations = table.split('\n').filter((line) => line.startsWith('|')).slice(2).map((line) => line.split('|')[1].replace(/\[\^[^\]]+\]/g, '').trim());
    assert.ok(situations.length > 0, id);
    for (const situation of situations) assert.ok(answer.includes(`| ${situation}`), `${id}: ${situation}`);
  }
});

test('when a process page defines its own words, compare shows them under that process and leaves out the processes that define none', async () => {
  const defines = (id) => distFile(`/processes/${id}.md`).includes('\n## Words used here\n');
  const all = data.sections.processes.map((p) => p.id);
  const ids = [all.find(defines), all.find((id) => !defines(id))];
  const result = await tool(env, 'compare', { ids });
  const [withWords, without] = result.structuredContent.processes;
  assert.match(withWords.wordsUsedHere, /^\| Word \| What it means here \|/m);
  assert.equal(without.wordsUsedHere, '');
  const words = textOf(result).split('\n## Words used here\n')[1].split('\n## ')[0];
  assert.ok(words.includes(`### ${withWords.title}\n`));
  assert.ok(!words.includes(`### ${without.title}\n`));
});

test('when compare is given processes, it shows each page\'s whole list of what it solves and does not solve', async () => {
  const ids = ['shape-up', 'scrum'];
  const answer = textOf(await tool(env, 'compare', { ids }));
  for (const id of ids) {
    for (const heading of ['What it solves', 'What it does not solve']) {
      const section = distFile(`/processes/${id}.md`).split(`## ${heading}\n`)[1].split('\n## ')[0];
      const leads = section.split('\n').filter((line) => line.startsWith('- **')).map((line) => line.split('**')[1]);
      assert.ok(leads.length > 0, `${id} ${heading}`);
      for (const lead of leads) assert.ok(answer.includes(`**${lead}**`), `${id} ${heading}: ${lead}`);
    }
  }
});

test('when get_starter_kit is asked about a process with no kit yet, it says so and returns how to adopt it', async () => {
  const id = data.sections.processes.find((p) => p.data['x-pb-kit'] === 'planned')?.id;
  if (!id) return;
  const result = await tool(env, 'get_starter_kit', { id });
  assert.equal(result.isError, undefined);
  assert.match(textOf(result), /There is no starter kit for .+ yet\./);
  assert.match(textOf(result), /## How to adopt it/);
  assertAbout(result);
});

test('when get_relations is asked about a process, it gives the relations the site shows, with addresses and sources', async () => {
  const result = await tool(env, 'get_relations', { id: 'scrum' });
  const { relations, sources } = result.structuredContent;
  const lean = relations.find((r) => r.id === 'lean');
  assert.equal(lean.type, 'derived-from');
  assert.equal(lean.label, 'Derived from');
  assert.equal(lean.url, data.find('processes', 'lean') ? absolute('/processes/lean/') : undefined);
  assert.ok(sources.length > 0);
  assertAbout(result);
});

const invalid = [
  ['search', {}, /"query" is required/],
  ['search', { query: '' }, /"query" is 0 characters long/],
  ['search', { query: 'x'.repeat(201) }, /"query" is 201 characters long/],
  ['search', { query: Array.from({ length: 17 }, (_, i) => `w${i}`).join(' ') }, /17 different words/],
  ['search', { query: '   ' }, /no word to look for/],
  ['search', { query: 'a\u0000b' }, /"query" holds control characters/],
  ['search', { query: 'x', limit: 26 }, /"limit" must be a whole number from 1 to 25/],
  ['search', { query: 'x', type: 'page' }, /"type" is "page"; it must be one of: process/],
  ['search', { query: 'x', lang: 'ja' }, /unknown argument "lang"/],
  ['list_processes', { kind: 'nope' }, /"kind" is "nope"/],
  ['list_processes', { offset: -1 }, /"offset" must be a whole number/],
  ['get_process', { id: 'no-such-process' }, /there is no process "no-such-process"/],
  ['get_process', { id: 5 }, /"id" must be a string/],
  ['get_process', { id: '../mcp-data/catalog.json' }, /there is no process/],
  ['get_problem', { id: 'no-such-problem' }, /there is no problem "no-such-problem"/],
  ['compare', { ids: ['scrum'] }, /"ids" has 1 entries; it takes 2 to 4/],
  ['compare', { ids: ['a', 'b', 'c', 'd', 'e'] }, /"ids" has 5 entries/],
  ['compare', { ids: 'scrum' }, /"ids" must be a list/],
  ['compare', { ids: ['scrum', 'Scrum'] }, /names the same process twice/],
  ['compare', { ids: ['scrum', 'nope'] }, /there is no process "nope"/],
  ['recommend', { answers: { requirements: 'soon' } }, /"answers\.requirements" is "soon"; it must be one of: fixed-upfront/],
  ['recommend', { answers: { weather: 'rain' } }, /unknown argument "answers\.weather"/],
  ['recommend', { answers: 'evolving' }, /"answers" must be an object/],
  ['recommend', { problems: ['nope'] }, /unknown problem ids: "nope"/],
  ['recommend', { problems: ['late-integration', 'late-integration'] }, /lists the same entry twice/],
  ['get_starter_kit', { id: 'nope' }, /there is no process "nope"/],
  ['get_relations', {}, /"id" is required/],
  ['get_relations', { id: 'scrum', __proto__x: 1 }, /unknown argument/],
];

test('when a tool is given arguments it cannot take, it answers a tool error that says what is wrong', async () => {
  for (const [name, args, wanted] of invalid) {
    const result = await tool(env, name, args);
    assert.equal(result.isError, true, `${name} ${JSON.stringify(args)}`);
    assert.match(result.content[0].text, wanted, name);
    assert.doesNotMatch(result.content[0].text, /\n\s*at |Error:|\.js:\d/, 'an internal message leaks');
  }
});

test('when an unknown tool is called, it answers invalid params', async () => {
  const { body } = await rpc(env, 'tools/call', { name: 'delete_process' });
  assert.equal(body.error.code, -32602);
});

test('when tools are called, nothing is asked of another host, nothing is logged and no argument reaches a file path', async (t) => {
  const outside = t.mock.method(globalThis, 'fetch', async () => new Response(''));
  const logs = ['log', 'info', 'warn', 'error', 'debug'].map((level) => t.mock.method(console, level, () => {}));
  const marker = 'privatewords';
  const spy = assetsFrom(distFile);
  const watched = environment(spy);
  await tool(watched, 'search', { query: marker });
  await tool(watched, 'get_process', { id: marker });
  await tool(watched, 'get_problem', { id: marker });
  await tool(watched, 'recommend', { problems: [marker] });
  await tool(watched, 'get_starter_kit', { id: marker });
  await tool(watched, 'get_process', { id: 'xp' });
  await worker.fetch(request(`{"${marker}`), watched);
  assert.equal(outside.mock.callCount(), 0);
  assert.equal(logs.reduce((sum, log) => sum + log.mock.callCount(), 0), 0);
  assert.deepEqual(spy.requested.filter((path) => path.includes(marker)), []);
});

test('when an answer would be larger than the limit, it is a tool error that says how to ask for less', async () => {
  const small = environment(assets, { MCP_MAX_RESPONSE_BYTES: '2000' });
  const result = await tool(small, 'get_process', { id: 'scrum' });
  assert.equal(result.isError, true);
  assert.match(result.content[0].text, /^The answer is too large to send\. Ask for less[^0-9]*$/);
});

test('when every process is asked for in the largest pages the tools allow, each answer fits the configured limit', async () => {
  const limit = Number(local.vars.MCP_MAX_RESPONSE_BYTES);
  const size = (result) => Buffer.byteLength(JSON.stringify(result));
  for (let offset = 0; offset < data.sections.processes.length; offset += 100) {
    const result = await tool(env, 'list_processes', { limit: 100, offset });
    assert.equal(result.isError, undefined);
    assert.ok(size(result) <= limit);
  }
  for (const [axis, values] of Object.entries(AXES)) {
    for (const value of values) assert.equal((await tool(env, 'recommend', { answers: { [axis]: value }, limit: 20 })).isError, undefined, `${axis}=${value}`);
  }
  for (const { id } of data.sections.processes) assert.equal((await tool(env, 'get_process', { id })).isError, undefined, id);
});

test('when one address has used its allowance, the answer is 429 and says how long to wait', async () => {
  const counts = new Map();
  const limiter = {
    async limit({ key }) {
      counts.set(key, (counts.get(key) ?? 0) + 1);
      return { success: counts.get(key) <= 2 };
    },
  };
  const limited = environment(assets, { MCP_RATE_LIMITER: limiter });
  const ping = (address) => worker.fetch(request({ jsonrpc: '2.0', id: 1, method: 'ping' }, { 'CF-Connecting-IP': address }), limited);
  assert.equal((await ping('192.0.2.1')).status, 200);
  assert.equal((await ping('192.0.2.1')).status, 200);
  const refused = await ping('192.0.2.1');
  assert.equal(refused.status, 429);
  assert.equal(refused.headers.get('Retry-After'), String(local.ratelimits[0].simple.period));
  assert.match(refused.headers.get('Access-Control-Expose-Headers'), /Retry-After/);
  assert.equal((await refused.json()).error.data.retryAfterSeconds, 60);
  assert.equal((await ping('192.0.2.2')).status, 200);
});

test('when the Worker is configured, only /mcp reaches it before the static files and request logs are off', () => {
  assert.deepEqual(config.assets.run_worker_first, ['/mcp']);
  assert.equal(config.observability.enabled, false);
});

test('when the configuration is read without an environment, it sets no limits, so they are not published', () => {
  assert.equal(config.vars, undefined);
  assert.equal(config.ratelimits, undefined);
});

test('when a limit is missing, the endpoint answers 500 and not without the limit', async (t) => {
  t.mock.method(console, 'error', () => {});
  for (const name of ['MCP_MAX_BODY_BYTES', 'MCP_MAX_RESPONSE_BYTES', 'MCP_RATE_LIMITER']) {
    const { response } = await rpc(environment(assets, { [name]: undefined }), 'ping');
    assert.equal(response.status, 500, name);
  }
});

test('when the endpoint answers, it sends the headers the static pages send, and no caching', async () => {
  const block = /^\/\*\n((?: {2}.+\n)+)/m.exec(readFileSync(resolve('public/_headers'), 'utf8'))[1];
  const declared = Object.fromEntries(block.trim().split('\n').map((line) => line.trim().split(/: (.*)/s).slice(0, 2)));
  assert.deepEqual(SECURITY_HEADERS, declared);
  const { response } = await rpc(env, 'ping');
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) assert.equal(response.headers.get(name), value, name);
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
  assert.equal(response.headers.get('Access-Control-Allow-Origin'), '*');
});

test('when a request is not one the transport allows, it is refused with the matching status', async () => {
  const status = async (made) => (await worker.fetch(made, env)).status;
  const ping = { jsonrpc: '2.0', id: 1, method: 'ping' };
  assert.equal(await status(request(null, {}, 'GET')), 405);
  assert.equal(await status(request(null, {}, 'DELETE')), 405);
  assert.equal(await status(request(null, {}, 'OPTIONS')), 204);
  assert.equal(await status(request(ping, { Origin: 'http://attacker.example' })), 403);
  assert.equal(await status(request(ping, { 'Content-Type': 'text/plain' })), 415);
  assert.equal(await status(request(ping, { Accept: 'text/html' })), 406);
  assert.equal(await status(request('x'.repeat(Number(local.vars.MCP_MAX_BODY_BYTES) + 1))), 413);
  assert.equal(await status(request('{')), 400);
  assert.equal(await status(request([ping])), 400);
});

test('when the Origin is checked, https sites and local pages pass and others do not', () => {
  for (const origin of [null, 'https://example.org', 'http://localhost:6274', 'http://127.0.0.1:3000']) assert.equal(checkOrigin(origin), true, String(origin));
  for (const origin of ['null', 'http://example.org', 'file://', 'https://example.org/path', 'nonsense']) assert.equal(checkOrigin(origin), false, origin);
});

test('when a limit is missing from the configuration, the answer is 500 without internal detail', async (t) => {
  t.mock.method(console, 'error', () => {});
  const response = await worker.fetch(request({ jsonrpc: '2.0', id: 1, method: 'ping' }), { ASSETS: assets });
  assert.equal(response.status, 500);
  assert.equal((await response.json()).error.message, 'Internal error');
});

test('when server.json and the page for agents are read, they name this endpoint and these tools', () => {
  const server = JSON.parse(readFileSync(resolve('../server.json'), 'utf8'));
  assert.deepEqual(server.remotes, [{ type: 'streamable-http', url: absolute('/mcp') }]);
  assert.ok(server.description.length <= 100, `${server.description.length} characters`);
  const guide = distFile('/for-agents/index.md');
  assert.ok(guide.includes(absolute('/mcp')));
  for (const { name } of TOOLS) assert.ok(guide.includes(`\`${name}\``), `${name} is not on the page for agents`);
});
