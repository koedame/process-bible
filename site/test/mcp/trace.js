import { appendFileSync } from 'node:fs';

const FILE = process.env.MCP_TEST_TRACE;
let count = 0;

export function trace(source, text) {
  if (!FILE) return;
  const at = new Date().toISOString();
  const lines = String(text).split('\n').filter((line) => line.trim() !== '');
  appendFileSync(FILE, lines.map((line) => `${at} [${source}] ${line}\n`).join(''));
}

function describeCall(body) {
  if (typeof body !== 'string' || !body.startsWith('{')) return '';
  const { method, params } = JSON.parse(body);
  return ` ${[method, params?.name ?? params?.uri].filter(Boolean).join(' ')}`;
}

export async function tracedFetch(input, init) {
  count += 1;
  const request = `#${count} ${init?.method ?? 'GET'} ${new URL(input).pathname}${describeCall(init?.body)}`;
  const started = performance.now();
  const note = (what) => trace('request', `${request} ${what} after ${Math.round(performance.now() - started)}ms`);
  trace('request', `${request} start`);
  let response;
  try {
    response = await fetch(input, init);
  } catch (error) {
    note(`failed (${error.name}: ${error.cause?.message ?? error.message})`);
    throw error;
  }
  note(`answered ${response.status}`);
  if (FILE && response.body) {
    response.clone().arrayBuffer().then(
      () => note('body complete'),
      (error) => note(`body failed (${error.name}: ${error.message})`),
    );
  }
  return response;
}
