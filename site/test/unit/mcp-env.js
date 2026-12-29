import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import worker from '../../worker/index.js';

export const ORIGIN = 'https://process-bible.koeda.me';
export const MODERN = '2026-07-28';
export const LEGACY = '2025-11-25';

export const config = JSON.parse(readFileSync(resolve('wrangler.jsonc'), 'utf8'));

export function assetsFrom(files) {
  const requested = [];
  return {
    requested,
    async fetch(request) {
      const { pathname } = new URL(request.url);
      requested.push(pathname);
      const body = files(pathname);
      return body === null ? new Response('not found', { status: 404 }) : new Response(body);
    },
  };
}

export const distFile = (pathname) => {
  try {
    return readFileSync(join(resolve('dist'), pathname), 'utf8');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
};

export const local = config.env.local;

const unlimited = { limit: async () => ({ success: true }) };

export const environment = (assets, extra = {}) => ({ ASSETS: assets, MCP_RATE_LIMITER: unlimited, ...local.vars, ...extra });

export const request = (body, headers = {}, method = 'POST') =>
  new Request(`${ORIGIN}/mcp`, {
    method,
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', ...headers },
    ...(method === 'POST' ? { body: typeof body === 'string' ? body : JSON.stringify(body) } : {}),
  });

export async function rpc(env, method, params, headers = {}) {
  const response = await worker.fetch(request({ jsonrpc: '2.0', id: 1, method, ...(params ? { params } : {}) }, headers), env);
  return { response, body: await response.json() };
}

export async function tool(env, name, args) {
  const { response, body } = await rpc(env, 'tools/call', { name, ...(args === undefined ? {} : { arguments: args }) });
  if (body.error) throw new Error(`${response.status} ${body.error.message}`);
  return body.result;
}

export const textOf = (result) => result.content.map((part) => part.text).join('\n\n');
