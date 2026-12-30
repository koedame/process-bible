import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';
import { SkillsClient } from '@modelcontextprotocol/client/ext/skills';
import { recommend } from '../../src/lib/recommend.js';
import { entries } from '../unit/zip-entries.js';
import { trace, tracedFetch } from './trace.js';

const SITE = resolve(import.meta.dirname, '../..');
const WRANGLER = join(SITE, 'node_modules/.bin/wrangler');
const NAMES = ['compare', 'get_problem', 'get_process', 'get_relations', 'get_starter_kit', 'list_processes', 'recommend', 'search'];

let server;
let base;
let state;

const freePort = () =>
  new Promise((done, fail) => {
    const probe = createServer();
    probe.once('error', fail);
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close(() => done(port));
    });
  });

async function waitForServer(url, child) {
  for (let i = 0; i < 300; i += 1) {
    if (child.exitCode !== null) throw new Error('wrangler dev exited early');
    try {
      return await tracedFetch(url);
    } catch (error) {
      if (error.cause === undefined) throw error;
      await new Promise((done) => setTimeout(done, 200));
    }
  }
  throw new Error('wrangler dev did not start');
}

async function waitForWorker(url, child) {
  for (let i = 0; i < 60; i += 1) {
    if (child.exitCode !== null) throw new Error('wrangler dev exited early');
    try {
      const response = await tracedFetch(url, { method: 'OPTIONS', signal: AbortSignal.timeout(5000) });
      if (response.status === 204) return;
    } catch (error) {
      if (error.name !== 'TimeoutError' && error.cause === undefined) throw error;
    }
    await new Promise((done) => setTimeout(done, 200));
  }
  throw new Error(`the worker did not answer on ${url}`);
}

before(async () => {
  assert.ok(existsSync(join(SITE, 'dist/mcp-data/catalog.json')), 'run `npm run build` first');
  const port = await freePort();
  state = mkdtempSync(join(tmpdir(), 'pb-wrangler-'));
  const args = ['dev', '--env', 'local', '--ip', '127.0.0.1', '--port', String(port), '--persist-to', state, '--log-level', 'debug', '--show-interactive-dev-session=false'];
  server = spawn(WRANGLER, args, { cwd: SITE, env: { ...process.env, WRANGLER_SEND_METRICS: 'false', CI: 'true' }, stdio: ['ignore', 'pipe', 'pipe'] });
  trace('test', `spawned wrangler dev on port ${port}`);
  server.stdout.on('data', (chunk) => trace('wrangler', chunk));
  server.stderr.on('data', (chunk) => trace('wrangler', chunk));
  server.once('exit', (code, signal) => trace('test', `wrangler dev exited (${signal ?? code})`));
  base = `http://127.0.0.1:${port}`;
  try {
    await waitForServer(`${base}/`, server);
    await waitForWorker(`${base}/mcp`, server);
  } catch (error) {
    trace('test', `startup failed: ${error.message}`);
    throw error;
  }
});

after(async () => {
  if (server && server.exitCode === null) {
    const exited = new Promise((done) => server.once('exit', done));
    server.kill('SIGTERM');
    await exited;
  }
  if (state) rmSync(state, { recursive: true, force: true });
});

for (const [era, options] of [
  ['2025-11-25', {}],
  ['2026-07-28', { versionNegotiation: { mode: { pin: '2026-07-28' } } }],
]) {
  describe(`the official client on protocol ${era}`, () => {
    let client;
    const call = (name, args) => client.callTool({ name, arguments: args });
    const written = (result) => result.content.map((part) => part.text).join('\n');

    before(async () => {
      client = new Client({ name: 'endpoint-test', version: '1.0.0' }, options);
      await client.connect(new StreamableHTTPClientTransport(new URL(`${base}/mcp`), { fetch: tracedFetch }));
      await client.listTools();
    });
    after(async () => {
      await client?.close();
    });

    test('when it connects and lists tools, it sees the server name and the eight tools', async () => {
      assert.equal(client.getServerVersion()?.name, 'process-bible');
      const { tools } = await client.listTools();
      assert.deepEqual(tools.map((t) => t.name).sort(), NAMES);
      for (const tool of tools) assert.equal(tool.outputSchema?.type, 'object', tool.name);
    });

    const calls = {
      search: [{ query: 'trunk based' }, /trunk-based/],
      list_processes: [{ layer: 'code-flow' }, /git-flow/],
      get_process: [{ id: 'scrum' }, /type: Process/],
      get_problem: [{ id: 'late-integration' }, /## What helps/],
      compare: [{ ids: ['git-flow', 'scrum'] }, /## What it does not solve/],
      recommend: [{ problems: ['late-integration'] }, /## Listed: \d+/],
      get_starter_kit: [{ id: 'scrum' }, /[Ss]tarter kit for Scrum/],
      get_relations: [{ id: 'scrum' }, /Derived from Lean/],
    };
    for (const name of NAMES) {
      test(`when it calls ${name}, it gets an answer with the site, the content version and the license`, async () => {
        const [args, wanted] = calls[name];
        const result = await call(name, args);
        assert.notEqual(result.isError, true, written(result));
        assert.ok(result.structuredContent, 'no structuredContent');
        assert.match(written(result), wanted);
        assert.match(written(result), /Process Bible \(https:\/\/process-bible\.koeda\.me\), content version .+CC BY 4\.0/);
      });
    }

    test('when it calls recommend, it gets what the function behind the chooser page gives for the data the page loads', async () => {
      const index = await (await tracedFetch(`${base}/choose-index.json`)).json();
      const query = { answers: { requirements: 'evolving', 'release-cadence': 'continuous' }, problems: ['late-integration'] };
      const expected = recommend(index, query);
      const { structuredContent } = await call('recommend', { ...query, limit: 20 });
      const strip = (list) => list.map(({ url, ...candidate }) => candidate);
      assert.ok(expected.candidates.length > 0);
      assert.deepEqual(strip(structuredContent.candidates), expected.candidates.slice(0, 20));
      assert.deepEqual(strip(structuredContent.near), expected.near.slice(0, 20));
    });

    const otherAnswers = [
      ['get_problem', 'without an id', {}],
      ['get_starter_kit', 'for a process started as part of another', { id: 'daily-scrum' }],
      ['get_starter_kit', 'for a process with no kit', { id: 'automotive-spice' }],
    ];
    for (const [name, which, args] of otherAnswers) {
      test(`when it calls ${name} ${which}, the client accepts the answer against the listed output schema`, async () => {
        const result = await call(name, args);
        assert.notEqual(result.isError, true, written(result));
        assert.ok(result.structuredContent, 'no structuredContent');
      });
    }

    test('when it calls a tool that does not exist, it gets an error', async () => {
      await assert.rejects(call('delete_process', {}), /Unknown tool/);
    });

    test('when it reads the skill, the files are those of the zip the site serves, including one with no extension', async () => {
      const zip = entries(Buffer.from(await (await tracedFetch(`${base}/skill/process-bible.zip`)).arrayBuffer()));
      const skills = new SkillsClient(client);
      const [skill] = (await skills.list()).skills;
      assert.equal(skill.resources.length, zip.size);
      const bare = skill.resources.find((file) => !/\.[^/]+$/.test(file.uri) && file.uri.includes('/kits/'));
      assert.ok(bare, 'a starter kit template with no extension');
      for (const uri of [skill.uri, bare.uri]) {
        const { bytes } = await skills.read(skill, uri);
        assert.ok(Buffer.from(bytes).equals(zip.get(uri.replace('skill://', ''))), uri);
      }
    });
  });
}

describe('the running Worker', () => {
  const post = (body, headers = {}) =>
    tracedFetch(`${base}/mcp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', ...headers },
      body: typeof body === 'string' ? body : JSON.stringify(body),
    });

  test('when the body is larger than the limit, it answers 413 without naming the limit', async () => {
    const response = await post('x'.repeat(200000));
    assert.equal(response.status, 413);
    assert.doesNotMatch((await response.json()).error.message, /\d/);
  });

  test('when the method is GET, it answers 405 with Allow', async () => {
    const response = await tracedFetch(`${base}/mcp`);
    assert.equal(response.status, 405);
    assert.equal(response.headers.get('Allow'), 'POST, OPTIONS');
  });

  test('when another address is asked for, the static files answer with the headers in _headers', async () => {
    const csp = /Content-Security-Policy: (default-src .+)/.exec(readFileSync(join(SITE, 'public/_headers'), 'utf8'))[1];
    const data = await tracedFetch(`${base}/mcp-data/catalog.json`);
    assert.equal(data.status, 200);
    assert.equal(data.headers.get('X-Robots-Tag'), 'noindex');
    const missing = await tracedFetch(`${base}/no-such-page/`);
    assert.equal(missing.status, 404);
    assert.equal(missing.headers.get('Content-Security-Policy'), csp);
  });

  test('when one address sends too many requests, it answers 429 with the seconds to wait', async () => {
    let refused;
    for (let i = 0; i < 200 && !refused; i += 1) {
      const response = await post({ jsonrpc: '2.0', id: i, method: 'ping' });
      if (response.status === 429) refused = response;
      else await response.text();
    }
    assert.ok(refused, 'the limit was never reached');
    assert.equal(refused.headers.get('Retry-After'), '60');
    assert.equal((await refused.json()).error.data.retryAfterSeconds, 60);
  });
});
