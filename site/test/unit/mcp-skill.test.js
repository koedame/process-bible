import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, test } from 'node:test';
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';
import { SkillsClient } from '@modelcontextprotocol/client/ext/skills';
import worker from '../../worker/index.js';
import { assetsFrom, distFile, environment, LEGACY, local, MODERN, ORIGIN, rpc } from './mcp-env.js';
import { entries } from './zip-entries.js';

assert.ok(existsSync(resolve('dist/mcp-data/skill.json')), 'Run `npm run build` first.');

const SKILL_URI = 'skill://process-bible/SKILL.md';
const EXTENSION = 'io.modelcontextprotocol/skills';
const assets = assetsFrom(distFile);
const env = environment(assets);

const zipped = new Map(
  [...entries(readFileSync(resolve('dist/skill/process-bible.zip')))].map(([name, data]) => [name.replace(/^process-bible\//, ''), data]),
);
const pathOf = (uri) => uri.replace('skill://process-bible/', '');

const legacy = (method, params) => rpc(env, method, params);
const meta = { 'io.modelcontextprotocol/protocolVersion': MODERN, 'io.modelcontextprotocol/clientCapabilities': {} };
const modern = (method, params = {}, headers = {}) =>
  rpc(env, method, { ...params, _meta: meta }, { 'MCP-Protocol-Version': MODERN, 'Mcp-Method': method, ...headers });
const read = (uri) => modern('resources/read', { uri }, { 'Mcp-Name': uri });

const connect = async (options) => {
  const client = new Client({ name: 'skill-test', version: '1.0.0' }, options);
  await client.connect(new StreamableHTTPClientTransport(new URL(`${ORIGIN}/mcp`), { fetch: (url, init) => worker.fetch(new Request(url, init), env) }));
  return client;
};

for (const [era, options] of [
  [LEGACY, {}],
  [MODERN, { versionNegotiation: { mode: { pin: MODERN } } }],
]) {
  describe(`the official skills client on protocol ${era}`, () => {
    test('when it lists skills, it gets the one skill and every file it reads is the file in the zip the site serves', async () => {
      const client = await connect(options);
      try {
        const skills = new SkillsClient(client);
        assert.equal(skills.supported, true);
        const { skills: listed } = await skills.list();
        assert.deepEqual(listed.map((skill) => skill.uri), [SKILL_URI]);
        const [skill] = listed;
        assert.equal(skill.frontmatter.name, 'process-bible');
        assert.deepEqual(skill.resources.map((file) => pathOf(file.uri)).sort(), [...zipped.keys()].sort());
        for (const file of skill.resources) {
          const got = await skills.read(skill, file.uri);
          assert.equal(got.verified, true, file.uri);
          assert.ok(Buffer.from(got.bytes).equals(zipped.get(pathOf(file.uri))), file.uri);
        }
        assert.deepEqual((await skills.get(SKILL_URI)).skill, skill);
      } finally {
        await client.close();
      }
    });
  });
}

test('when a client of either era connects, it sees the tools, resources and skills capabilities', async () => {
  const wanted = { tools: {}, resources: {}, extensions: { [EXTENSION]: {} } };
  assert.deepEqual((await legacy('initialize', { protocolVersion: LEGACY, capabilities: {}, clientInfo: { name: 't', version: '1' } })).body.result.capabilities, wanted);
  assert.deepEqual((await modern('server/discover')).body.result.capabilities, wanted);
});

test('when skills are listed or one is got, the result says how long it may be kept, in both eras', async () => {
  for (const call of [legacy, modern]) {
    for (const [method, params] of [['skills/list', {}], ['skills/get', { uri: SKILL_URI }]]) {
      const { result } = (await call(method, params)).body;
      assert.equal(result.cacheScope, 'public', method);
      assert.equal(typeof result.ttlMs, 'number', method);
    }
  }
  assert.equal((await modern('skills/list')).body.result.resultType, 'complete');
});

test('when a skill the server does not serve is got, or no uri is given, it is invalid params', async () => {
  for (const params of [{ uri: 'skill://other/SKILL.md' }, { uri: 'skill://process-bible/references/catalog/processes.md' }, {}]) {
    assert.equal((await legacy('skills/get', params)).body.error.code, -32602, JSON.stringify(params));
  }
});

test('when resources are listed, only SKILL.md is named and a template covers the other files', async () => {
  const { resources } = (await legacy('resources/list')).body.result;
  const size = zipped.get('SKILL.md').length;
  assert.deepEqual(resources.map(({ description, ...rest }) => rest), [{ uri: SKILL_URI, name: 'process-bible', mimeType: 'text/markdown', size }]);
  assert.match(resources[0].description, /ways of working/);
  const { resourceTemplates } = (await legacy('resources/templates/list')).body.result;
  assert.deepEqual(resourceTemplates.map((t) => t.uriTemplate), ['skill://process-bible/{+path}']);
});

test('when a list is asked for with a cursor the server never gave, it is invalid params', async () => {
  for (const method of ['skills/list', 'resources/list', 'resources/templates/list', 'tools/list']) {
    assert.equal((await legacy(method, { cursor: 'x' })).body.error.code, -32602, method);
  }
});

test('when a file of the skill is read, it has the type of its name', async () => {
  const types = async (path) => (await legacy('resources/read', { uri: `skill://process-bible/${path}` })).body.result.contents[0].mimeType;
  assert.equal(await types('SKILL.md'), 'text/markdown');
  assert.equal(await types('LICENSE'), 'text/plain');
  const csv = [...zipped.keys()].find((path) => path.endsWith('.csv'));
  assert.equal(await types(csv), 'text/csv');
});

test('when an address that is not a file of the skill is read, it is not found and no asset is asked for', async () => {
  const asked = ['skill://process-bible/../catalog.json', 'skill://process-bible/%2e%2e/catalog.json', 'skill://other/SKILL.md', 'skill://process-bible/', `${ORIGIN}/llms.txt`];
  await legacy('skills/list');
  const before = assets.requested.length;
  for (const uri of asked) {
    assert.equal((await legacy('resources/read', { uri })).body.error.code, -32002, uri);
    assert.equal((await read(uri)).body.error.code, -32602, uri);
  }
  assert.equal(assets.requested.length, before);
});

test('when a resource is read by a client of the stateless era without the matching Mcp-Name header, it is refused', async () => {
  for (const headers of [{}, { 'Mcp-Name': 'skill://process-bible/LICENSE' }]) {
    const { response, body } = await modern('resources/read', { uri: SKILL_URI }, headers);
    assert.equal(response.status, 400);
    assert.equal(body.error.code, -32020);
  }
});

test('when the skill is served within the limit on answers, its list and its largest file both fit', async () => {
  const limit = Number(local.vars.MCP_MAX_RESPONSE_BYTES);
  const size = ({ body }) => Buffer.byteLength(JSON.stringify(body.result));
  assert.ok(size(await legacy('skills/list')) <= limit);
  const [largest] = [...zipped].sort(([, a], [, b]) => b.length - a.length)[0];
  assert.ok(size(await read(`skill://process-bible/${largest}`)) <= limit);
});

test('when the skill list or a file is larger than the limit on answers, it is an error and not a cut answer', async () => {
  const small = environment(assets, { MCP_MAX_RESPONSE_BYTES: '2000' });
  for (const [method, params] of [['skills/list', {}], ['resources/read', { uri: SKILL_URI }]]) {
    const { response, body } = await rpc(small, method, params);
    assert.equal(response.status, 200);
    assert.equal(body.error.code, -32603, method);
    assert.match(body.error.message, /too large/);
    assert.equal(body.result, undefined);
  }
});
