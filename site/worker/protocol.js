import { echo } from './echo.js';
import { listedResources, readResource, resourceTemplates, skillEntry } from './skill.js';
import { callTool, TOOLS } from './tools.js';

export const MODERN_VERSIONS = ['2026-07-28'];
export const LEGACY_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26'];

const SERVER_INFO = { name: 'process-bible', title: 'Process Bible', version: '1.0.0' };
const INSTRUCTIONS =
  'Read-only access to Process Bible, a catalog of ways of working in software, product and design: what each one solves, ' +
  'what it does not, when it fits, how it relates to others and how to adopt it. Use recommend with a situation or with ' +
  'problems, or search when you have words. get_problem without an id lists the problem ids that recommend takes. ' +
  'Read a whole page with get_process. The same catalog is also an Agent Skill served as resources, starting at ' +
  'skill://process-bible/SKILL.md, for hosts that load skills over MCP. Every claim cites a public source or is marked "Our reading"; keep that ' +
  'difference when you answer, and name the sources.';
const CAPABILITIES = { tools: {}, resources: {}, extensions: { 'io.modelcontextprotocol/skills': {} } };
const CACHE = { ttlMs: 3600000, cacheScope: 'public' };

const META_VERSION = 'io.modelcontextprotocol/protocolVersion';
const META_CAPABILITIES = 'io.modelcontextprotocol/clientCapabilities';

export class RpcError extends Error {
  constructor(code, message, { status = 200, data } = {}) {
    super(message);
    this.code = code;
    this.status = status;
    this.data = data;
  }
}

const PARSE_ERROR = -32700;
const INVALID_REQUEST = -32600;
const METHOD_NOT_FOUND = -32601;
const INVALID_PARAMS = -32602;
const INTERNAL_ERROR = -32603;
const RESOURCE_NOT_FOUND = -32002;
const HEADER_MISMATCH = -32020;
const UNSUPPORTED_PROTOCOL_VERSION = -32022;

export const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);

export function errorBody(id, error) {
  return {
    jsonrpc: '2.0',
    ...(id !== undefined ? { id } : {}),
    error: { code: error.code, message: error.message, ...(error.data !== undefined ? { data: error.data } : {}) },
  };
}

export function parseError(message) {
  return new RpcError(PARSE_ERROR, message, { status: 400 });
}

export function invalidRequest(message) {
  return new RpcError(INVALID_REQUEST, message, { status: 400 });
}

function decodeHeaderValue(value) {
  const match = /^=\?base64\?([A-Za-z0-9+/]*={0,2})\?=$/.exec(value);
  if (!match) return value;
  try {
    const bytes = Uint8Array.from(atob(match[1]), (c) => c.charCodeAt(0));
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  } catch {
    throw new RpcError(HEADER_MISMATCH, 'Mcp-Name header is not valid Base64-encoded UTF-8', { status: 400 });
  }
}

const NAMED_BY = { 'tools/call': 'name', 'resources/read': 'uri' };

function selectEra(message, headers) {
  const meta = isObject(message.params?._meta) ? message.params._meta : undefined;
  const bodyVersion = meta?.[META_VERSION];
  const headerVersion = headers.get('MCP-Protocol-Version');

  if (message.method === 'initialize') return { era: 'legacy' };

  if (bodyVersion !== undefined) {
    if (typeof bodyVersion !== 'string') throw new RpcError(INVALID_PARAMS, `${META_VERSION} must be a string`, { status: 400 });
    if (headerVersion === null) throw new RpcError(HEADER_MISMATCH, 'MCP-Protocol-Version header is missing', { status: 400 });
    if (headerVersion !== bodyVersion) {
      throw new RpcError(HEADER_MISMATCH, `MCP-Protocol-Version header '${echo(headerVersion)}' does not match the body '${echo(bodyVersion)}'`, { status: 400 });
    }
    if (!MODERN_VERSIONS.includes(bodyVersion)) {
      throw new RpcError(UNSUPPORTED_PROTOCOL_VERSION, `Unsupported protocol version: ${echo(bodyVersion)}`, {
        status: 400,
        data: { supported: MODERN_VERSIONS, requested: bodyVersion },
      });
    }
    if (!isObject(meta[META_CAPABILITIES])) throw new RpcError(INVALID_PARAMS, `${META_CAPABILITIES} is required in _meta`, { status: 400 });
    if (message.id !== undefined) {
      const method = headers.get('Mcp-Method');
      if (method === null) throw new RpcError(HEADER_MISMATCH, 'Mcp-Method header is missing', { status: 400 });
      if (method !== message.method) throw new RpcError(HEADER_MISMATCH, `Mcp-Method header '${echo(method)}' does not match the body '${echo(message.method)}'`, { status: 400 });
      const named = NAMED_BY[message.method];
      if (named) {
        const raw = headers.get('Mcp-Name');
        if (raw === null) throw new RpcError(HEADER_MISMATCH, 'Mcp-Name header is missing', { status: 400 });
        if (decodeHeaderValue(raw) !== message.params?.[named]) {
          throw new RpcError(HEADER_MISMATCH, `Mcp-Name header does not match the body ${named}`, { status: 400 });
        }
      }
    }
    return { era: 'modern', version: bodyVersion };
  }

  if (headerVersion !== null && MODERN_VERSIONS.includes(headerVersion)) {
    throw new RpcError(INVALID_PARAMS, `${META_VERSION} is required in params._meta`, { status: 400 });
  }
  if (headerVersion === null || LEGACY_VERSIONS.includes(headerVersion)) return { era: 'legacy', version: headerVersion ?? '2025-03-26' };
  throw new RpcError(UNSUPPORTED_PROTOCOL_VERSION, `Unsupported protocol version: ${echo(headerVersion)}`, {
    status: 400,
    data: { supported: [...MODERN_VERSIONS, ...LEGACY_VERSIONS], requested: headerVersion },
  });
}

const stringParam = (params, key) => {
  const value = params?.[key];
  if (typeof value !== 'string' || value.length === 0 || value.length > 2048) throw new RpcError(INVALID_PARAMS, `params.${key} must be a non-empty string`);
  return value;
};

const onePage = (params) => {
  if (params?.cursor !== undefined) throw new RpcError(INVALID_PARAMS, 'Unknown cursor');
};

const list = (key, items) => ({
  cacheable: true,
  handler: async (params, env) => {
    onePage(params);
    return { [key]: await items(env) };
  },
});

const METHODS = {
  initialize: {
    eras: ['legacy'],
    handler: async (params) => {
      const requested = params?.protocolVersion;
      return {
        protocolVersion: LEGACY_VERSIONS.includes(requested) ? requested : LEGACY_VERSIONS[0],
        capabilities: CAPABILITIES,
        serverInfo: SERVER_INFO,
        instructions: INSTRUCTIONS,
      };
    },
  },
  ping: { eras: ['legacy'], handler: async () => ({}) },
  'server/discover': {
    eras: ['modern'],
    cacheable: true,
    handler: async () => ({ supportedVersions: MODERN_VERSIONS, capabilities: CAPABILITIES, instructions: INSTRUCTIONS }),
  },
  'tools/list': list('tools', async () => TOOLS),
  'tools/call': {
    handler: async (params, env, limits) => {
      const name = stringParam(params, 'name');
      const result = await callTool(env, name, params.arguments, limits);
      if (!result) throw new RpcError(INVALID_PARAMS, `Unknown tool: ${echo(name)}`);
      return result;
    },
  },
  'resources/list': { ...list('resources', listedResources), bounded: true },
  'resources/templates/list': { ...list('resourceTemplates', resourceTemplates), bounded: true },
  'resources/read': {
    cacheable: true,
    bounded: true,
    handler: async (params, env, limits, era) => {
      const uri = stringParam(params, 'uri');
      const content = await readResource(env, uri);
      if (!content) throw new RpcError(era === 'modern' ? INVALID_PARAMS : RESOURCE_NOT_FOUND, `Resource not found: ${echo(uri)}`);
      return { contents: [content] };
    },
  },
  'skills/list': { ...list('skills', async (env) => [await skillEntry(env)]), alwaysCache: true, bounded: true },
  'skills/get': {
    alwaysCache: true,
    bounded: true,
    handler: async (params, env) => {
      const uri = stringParam(params, 'uri');
      const skill = await skillEntry(env);
      if (uri !== skill.uri) throw new RpcError(INVALID_PARAMS, `Unknown skill: ${echo(uri)}`);
      return { skill };
    },
  },
};

const byteLength = (value) => new TextEncoder().encode(JSON.stringify(value)).length;

export async function handleMessage(message, headers, env, limits) {
  if (!isObject(message)) throw invalidRequest('The body must be a single JSON-RPC request or notification');
  if (message.jsonrpc !== '2.0') throw invalidRequest('jsonrpc must be "2.0"');
  const hasId = Object.hasOwn(message, 'id');
  if (typeof message.method !== 'string') {
    throw invalidRequest(hasId && ('result' in message || 'error' in message) ? 'This endpoint does not take JSON-RPC responses' : 'method must be a string');
  }
  if (hasId && !(typeof message.id === 'string' || (typeof message.id === 'number' && Number.isFinite(message.id)))) {
    throw invalidRequest('id must be a string or a number');
  }
  if (message.params !== undefined && !isObject(message.params)) throw invalidRequest('params must be an object');

  let era;
  try {
    ({ era } = selectEra(message, headers));
  } catch (error) {
    if (error instanceof RpcError) return { status: error.status, body: errorBody(hasId ? message.id : undefined, error) };
    throw error;
  }

  if (!hasId) return { status: 202, body: null };

  const id = message.id;
  const method = Object.hasOwn(METHODS, message.method) ? METHODS[message.method] : undefined;
  if (!method || (method.eras && !method.eras.includes(era))) {
    return { status: era === 'modern' ? 404 : 200, body: errorBody(id, new RpcError(METHOD_NOT_FOUND, `Method not found: ${echo(message.method)}`)) };
  }

  try {
    let result = await method.handler(message.params, env, limits, era);
    if (method.alwaysCache) result = { ...result, ...CACHE };
    if (era === 'modern') {
      result = { resultType: 'complete', ...result, ...(method.cacheable ? CACHE : {}), _meta: { 'io.modelcontextprotocol/serverInfo': SERVER_INFO } };
    }
    if (method.bounded && byteLength(result) > limits.responseBytes) throw new RpcError(INTERNAL_ERROR, 'The answer is too large to send');
    return { status: 200, body: { jsonrpc: '2.0', id, result } };
  } catch (error) {
    if (error instanceof RpcError) return { status: error.status, body: errorBody(id, error) };
    console.error(JSON.stringify({ message: 'mcp handler failed', method: message.method, error: String(error?.stack ?? error) }));
    return { status: 500, body: errorBody(id, new RpcError(INTERNAL_ERROR, 'Internal error')) };
  }
}
